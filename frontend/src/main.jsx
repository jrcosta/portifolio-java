import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  LogIn,
  LogOut,
  PlusCircle,
  Wallet,
} from "lucide-react";
import "./styles.css";

const BASE_URL = "http://localhost:8080/api";
const TRANSACTIONS_URL = `${BASE_URL}/transactions`;
const DEMO_USER = {
  email: "demo@fintrack.com",
  password: "demo123",
};

const moneyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function formatCurrencyInput(value) {
  const digits = value.replace(/\D/g, "");
  const amount = Number(digits || "0") / 100;
  return moneyFormatter.format(amount);
}

function parseCurrencyInput(value) {
  const digits = value.replace(/\D/g, "");
  return Number(digits || "0") / 100;
}

function App() {
  const [session, setSession] = useState(() => {
    const storedSession = localStorage.getItem("fintrack-session");
    return storedSession ? JSON.parse(storedSession) : null;
  });
  const [loginForm, setLoginForm] = useState(DEMO_USER);
  const [loginError, setLoginError] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ balance: 0, income: 0, expense: 0 });
  const [form, setForm] = useState({
    description: "",
    amount: "",
    type: "EXPENSE",
    category: "",
    date: new Date().toISOString().slice(0, 10),
  });

  async function loadData() {
    const [transactionsResponse, summaryResponse] = await Promise.all([
      fetch(TRANSACTIONS_URL),
      fetch(`${TRANSACTIONS_URL}/summary`),
    ]);

    setTransactions(await transactionsResponse.json());
    setSummary(await summaryResponse.json());
  }

  useEffect(() => {
    if (session) {
      loadData();
    }
  }, [session]);

  async function handleLogin(event) {
    event.preventDefault();
    setLoginError("");

    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm),
    });

    if (!response.ok) {
      setLoginError("Email ou senha invalidos.");
      return;
    }

    const nextSession = await response.json();
    localStorage.setItem("fintrack-session", JSON.stringify(nextSession));
    setSession(nextSession);
  }

  function handleLogout() {
    localStorage.removeItem("fintrack-session");
    setSession(null);
    setTransactions([]);
    setSummary({ balance: 0, income: 0, expense: 0 });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    await fetch(TRANSACTIONS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        amount: parseCurrencyInput(form.amount),
      }),
    });

    setForm({
      description: "",
      amount: "",
      type: "EXPENSE",
      category: "",
      date: new Date().toISOString().slice(0, 10),
    });
    await loadData();
  }

  const cards = useMemo(
    () => [
      { label: "Saldo", value: summary.balance, icon: Wallet },
      { label: "Receitas", value: summary.income, icon: ArrowUpCircle },
      { label: "Despesas", value: summary.expense, icon: ArrowDownCircle },
    ],
    [summary],
  );

  if (!session) {
    return (
      <main className="login-shell">
        <section className="login-panel">
          <div className="login-copy">
            <p>FinTrack</p>
            <h1>Entrar no painel financeiro</h1>
            <span>Sistema para demonstracao do uso das tecnologias:</span>
            <ul className="stack-list">
              <li>Java 21</li>
              <li>Spring Boot 3</li>
              <li>React</li>
              <li>Vite</li>
              <li>API REST</li>
            </ul>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <label>
              Email
              <input
                required
                type="email"
                value={loginForm.email}
                onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })}
              />
            </label>
            <label>
              Senha
              <input
                required
                type="password"
                value={loginForm.password}
                onChange={(event) =>
                  setLoginForm({ ...loginForm, password: event.target.value })
                }
              />
            </label>

            <div className="demo-user">
              <strong>Usuario de exemplo</strong>
              <span>Email: {DEMO_USER.email}</span>
              <span>Senha: {DEMO_USER.password}</span>
            </div>

            {loginError && <p className="form-error">{loginError}</p>}

            <button className="primary-button" type="submit">
              <LogIn size={18} />
              Entrar
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <section className="page-header">
        <div>
          <p>FinTrack</p>
          <h1>Controle financeiro pessoal</h1>
        </div>
        <button className="secondary-button" type="button" onClick={handleLogout}>
          <LogOut size={18} />
          Sair
        </button>
      </section>

      <section className="summary-grid">
        {cards.map((card) => (
          <article className="summary-card" key={card.label}>
            <card.icon size={24} />
            <span>{card.label}</span>
            <strong>{moneyFormatter.format(card.value)}</strong>
          </article>
        ))}
      </section>

      <section className="content-grid">
        <form className="transaction-form" onSubmit={handleSubmit}>
          <h2>Nova transacao</h2>
          <input
            required
            placeholder="Descricao"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
          <input
            required
            inputMode="numeric"
            placeholder="Valor"
            value={form.amount}
            onChange={(event) =>
              setForm({ ...form, amount: formatCurrencyInput(event.target.value) })
            }
          />
          <div className="segmented-control">
            <button
              type="button"
              className={form.type === "EXPENSE" ? "active" : ""}
              onClick={() => setForm({ ...form, type: "EXPENSE" })}
            >
              Despesa
            </button>
            <button
              type="button"
              className={form.type === "INCOME" ? "active" : ""}
              onClick={() => setForm({ ...form, type: "INCOME" })}
            >
              Receita
            </button>
          </div>
          <input
            required
            placeholder="Categoria"
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
          />
          <input
            required
            type="date"
            value={form.date}
            onChange={(event) => setForm({ ...form, date: event.target.value })}
          />
          <button className="primary-button" type="submit">
            <PlusCircle size={18} />
            Adicionar
          </button>
        </form>

        <section className="transactions-panel">
          <h2>Movimentacoes</h2>
          <div className="transaction-list">
            {transactions.map((transaction) => (
              <article className="transaction-item" key={transaction.id}>
                <div>
                  <strong>{transaction.description}</strong>
                  <span>{transaction.category} - {transaction.date}</span>
                </div>
                <strong className={transaction.type === "INCOME" ? "income" : "expense"}>
                  {transaction.type === "INCOME" ? "+" : "-"}
                  {moneyFormatter.format(transaction.amount)}
                </strong>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
