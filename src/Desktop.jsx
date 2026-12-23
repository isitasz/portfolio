import { FormattedText } from "./FormattedText.jsx";
import { content } from "./content.js";
// Recovered React components. Edit this file as normal JSX.
import React from "react";
import { styles } from "./styles.js";
import * as DesktopContext from "./DesktopContext.jsx";
var desktopContext = DesktopContext,
  welcomeStyles = styles[69229];
function Welcome() {
  let { closeWindow: a } = desktopContext.useDesktop(),
    [f, g] = React.useState(1);
  return (
    React.useEffect(() => {
      fetch("https://countapi.mileshilliard.com/api/v1/hit/isitasz-visits")
        .then((res) => res.json())
        .then((data) => g(data.value))
        .catch(() => g(0));
    }, []),
    f.toString().padStart(6, "0").split(""),
    (
      <div className={welcomeStyles.aboutContainer}>
        <h2>{"Bem vindo ao meu portfólio!"}</h2>
        <br />
        <p>
          <strong>{"📁 Guia de Navegação:"}</strong>
        </p>
        <ul>
          <li>
            <strong>{"About Me:"}</strong>
            {
              " um perfil pessoal inspirado no MySpace para compartilhar meu histórico, experiências e interesses."
            }
          </li>
          <li>
            <strong>{"FAQ:"}</strong>
            {" respondendo possíveis perguntas sobre o portfólio."}
          </li>
          <li>
            <strong>{"My Projects:"}</strong>
            {
              " uma exposição dos meus projetos."
            }
          </li>
          <li>
            <strong>{"Contact:"}</strong>
            {
              " mande uma mensagem diretamente ao meu inbox usando um formulário retrô."
            }
          </li>
          <li>
            <strong>{"Calculator:"}</strong>
            {
              " uma calculadora funcional pra operações básicas."
            }
          </li>
          <li>
            <strong>{"Notepad:"}</strong>
            {
              " um editor de texto funcional com armazenamento local automático."
            }
          </li>
          <li>
            <strong>{"Paint:"}</strong>
            {
              " uma recriação do Microsoft Paint, com opção de salvar seu desenho."
            }
          </li>
          <li>
            <strong>{"Guestbook:"}</strong>
            {" deixe uma mensagem e, se quiser, anexe seu desenho do Paint."}
          </li>
          <li>
            <strong>{"Music Player:"}</strong>
            {
              " uma interface estilo de Windows Media Player com opções de músicas e controlador de volume."
            }
          </li>
          <li>
            <strong>{"Games:"}</strong>
            {
              " recriações do clássico Campo Minado e do Termo."
            }
          </li>
        </ul>
        <br />
        <div className={welcomeStyles.buttonContainer}>
          <button type="button" onClick={() => a("welcome")}>
            {"Okay!"}
          </button>
        </div>
      </div>
    )
  );
}
var g = DesktopContext,
  profileStyles = styles[54973];
const resumePath = "/curriculo-isabella-camillo.pdf";
function About() {
  let [a, d] = React.useState([]),
    e = (a, b) => {
      d((b) => [...b, ...a]);
      let c = new Set(a.map((a) => a.id));
      setTimeout(() => {
        d((a) => a.filter((a) => !c.has(a.id)));
      }, b);
    };
  return (
    <div className={profileStyles.myspaceContainer}>
      <div className={profileStyles.animationStage}>
        {a.map((a) =>
          "heart" === a.type ? (
            <span
              className={profileStyles.flyingHeart}
              style={{
                top: a.top,
                animationDelay: a.delay,
              }}
              key={a.id}
            >
              {a.emoji}
            </span>
          ) : "star" === a.type ? (
            <span
              className={profileStyles.fallingStar}
              style={{
                left: a.left,
                animationDelay: a.delay,
              }}
              key={a.id}
            >
              {a.emoji}
            </span>
          ) : "poop" === a.type ? (
            <span className={profileStyles.fallingPoop} key={a.id}>
              {a.emoji}
            </span>
          ) : "confetti" === a.type ? (
            <span
              className={profileStyles.partyConfetti}
              style={{
                left: a.left,
                top: a.top,
                "--dx": a.dx,
                "--dy": a.dy,
              }}
              key={a.id}
            >
              {a.emoji}
            </span>
          ) : null,
        )}
      </div>
      <div className={profileStyles.topHeader}>
        <a
          href="#"
          className={profileStyles.logoArea}
          onClick={(a) => a.preventDefault()}
        >
          <img
            src="/myspace/myportfolio.png"
            alt="MySpace Logo"
            className={profileStyles.customLogo}
          />
        </a>
      </div>
      <div className={profileStyles.navBar}>
        <a href={content.profile.socials[0][1]} target="_blank">
          {"LinkedIn"}
        </a>{" "}
        {"|"}
        <a href={content.profile.socials[1][1]} target="_blank">
          {"Github"}
        </a>{" "}
        {"|"}{" "}
        <a href={content.profile.socials[2][1]} target="_blank">
          {"Email"}
        </a>
      </div>
      <div className={profileStyles.profileGrid}>
        <div className={profileStyles.leftColumn}>
          <div className={profileStyles.profileCard}>
            <div>
              <div className={profileStyles.profileName}>
                <FormattedText>{content.profile.name}</FormattedText>
              </div>
              <img
                src="/myspace/with-bg.png"
                alt="Profile Avatar"
                className={profileStyles.avatar}
              />
            </div>
            <div>
              <div className={profileStyles.Status}>
                {'"Xx_ sCytH3 _xX"'}
              </div>
              <div className={profileStyles.onlineBadge}>
                <img src="/myspace/user-online.gif" />
              </div>
              <div>
                <strong>{"Pronouns:"}</strong>
                { " " }<FormattedText>{content.profile.pronouns}</FormattedText>
              </div>
              <div>
                <strong>{"Birthday:"}</strong>
                { " " }<FormattedText>{content.profile.birthday}</FormattedText>
              </div>
              <div>
                <strong>{"Location:"}</strong>
                { " " }<FormattedText>{content.profile.location}</FormattedText>
              </div>
            </div>
          </div>
          <div className={profileStyles.contactBox}>
            <div className={profileStyles.boxHeader}>{"Contacting Isabella:"}</div>
            <div className={profileStyles.contactGrid}>
              <a
                href="#"
                onClick={(a) => {
                  (a.preventDefault(),
                    (0, g.E)("woosh"),
                    e(
                      Array.from({
                        length: 5,
                      }).map((a, b) => ({
                        id: Date.now() + Math.random(),
                        type: "heart",
                        emoji: b % 2 == 0 ? "💌" : "💖",
                        top: `${30 + 12 * b}%`,
                        delay: `${0.3 * b}s`,
                      })),
                      3800,
                    ));
                }}
              >
                <i className="fas fa-envelope" />
                {" Send Message"}
              </a>
              <a
                href="#"
                onClick={(a) => {
                  (a.preventDefault(), (0, g.E)("fanfare"));
                  let b = ["🎉", "🎊", "🤝", "🥳", "🙌", "✨"];
                  e(
                    Array.from({
                      length: 16,
                    }).map((a, c) => {
                      let d = (c / 16) * 360,
                        e = 120 + 160 * Math.random(),
                        f = `${Math.cos((d * Math.PI) / 180) * e}px`,
                        g = `${-Math.abs(Math.sin((d * Math.PI) / 180) * e) - 80}px`;
                      return {
                        id: Date.now() + Math.random(),
                        type: "confetti",
                        emoji: b[c % b.length],
                        left: "50%",
                        top: "60%",
                        dx: f,
                        dy: g,
                      };
                    }),
                    3800,
                  );
                }}
              >
                <i className="fas fa-user-plus" />
              {" Add to Friends"}
              </a>
              <a
                href="#"
                onClick={(a) => {
                  (a.preventDefault(),
                    (0, g.E)("taDa"),
                    e(
                      Array.from({
                        length: 12,
                      }).map((a, b) => ({
                        id: Date.now() + Math.random(),
                        type: "star",
                        emoji: ["⭐", "🌟", "✨", "💫"][b % 4],
                        left: `${90 * Math.random()}%`,
                        delay: `${0.8 * Math.random()}s`,
                      })),
                      4800,
                    ));
                }}
              >
                <i className="fas fa-star" />
              {" Add to Favorites"}
              </a>
              <a
                href="#"
                onClick={(a) => {
                  (a.preventDefault(),
                    (0, g.E)("fart"),
                    e(
                      [
                        {
                          id: Date.now() + Math.random(),
                          type: "poop",
                          emoji: "💩",
                        },
                      ],
                      3200,
                    ));
                }}
              >
                <i className="fas fa-ban" />
              {" Block User"}
              </a>
            </div>
          </div>
          <div className={profileStyles.interestsBox}>
            <div className={profileStyles.boxHeader}>
              {"Isabella's Interests"}
            </div>
            <div className={profileStyles.interestsContent}>
              <table>
                <tbody>
                  <tr>
                    <td>{"Redes e sistemas distribuídos"}</td>
                    <td><FormattedText>{content.profile.interests.um}</FormattedText></td>
                  </tr>
                  <tr>
                    <td>{"Infra e Cloud"}</td>
                    <td><FormattedText>{content.profile.interests.dois}</FormattedText></td>
                  </tr>
                  <tr>
                    <td>{"Segurança e Arquitetura de Software"}</td>
                    <td><FormattedText>{content.profile.interests.tres}</FormattedText></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className={profileStyles.rightColumn}>
          <div className={profileStyles.networkBanner}>
            {"Isabella is in your extended network!"}
          </div>
          <div className={profileStyles.sectionBox}>
            <div className={profileStyles.sectionTitle}>
              {"Isabella's Blurbs"}
            </div>
            <div className={profileStyles.sectionContent}>
              <strong
                style={{
                  color: "#9956d1",
                }}
              >
                {"About me:"}
              </strong>
              <p
                style={{
                  marginTop: "4px",
                }}
              >
                <FormattedText>{content.profile.bio}</FormattedText>
              </p>
              <br />
              <strong
                style={{
                  color: "#9956d1",
                }}
              >
                {"Focus:"}
              </strong>
              <p
                style={{
                  marginTop: "4px",
                }}
              >
                <FormattedText>{content.profile.meet}</FormattedText>
              </p>
            </div>
          </div>
          <div className={profileStyles.friendsBox}>
            <div className={profileStyles.friendsHeader}>
              <span>{"Isabella's Tech Stack"}</span>
              <span>{"Top 8"}</span>
            </div>
            <div className={profileStyles.top8Grid}>
              <div className={profileStyles.friendCard}>
                <span>{"Tom"}</span>
                <img src="/myspace/tom.jpg" alt="Tom" />
              </div>
              <div className={profileStyles.friendCard}>
                <span>{"Python"}</span>
                <img src="/myspace/python.jpg" alt="Python" />
              </div>
              <div className={profileStyles.friendCard}>
                <span>{"C++"}</span>
                <img src="/myspace/cplus.png" alt="C++" />
              </div>
              <div className={profileStyles.friendCard}>
                <span>{"Rust"}</span>
                <img src="/myspace/rust.png" alt="Rust" />
              </div>
              <div className={profileStyles.friendCard}>
                <span>{"Java"}</span>
                <img src="/myspace/java.png" alt="Java" />
              </div>
              <div className={profileStyles.friendCard}>
                <span>{"SQL"}</span>
                <img src="/myspace/sql.png" alt="SQL" />
              </div>
              <div className={profileStyles.friendCard}>
                <span>{"Bash"}</span>
                <img src="/myspace/bash.png" alt="Bash" />
              </div>
              <div className={profileStyles.friendCard}>
                <span>{"Git"}</span>
                <img src="/myspace/git.png" alt="Git" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ textAlign: "center", padding: "16px 8px 8px" }}>
        <a
          href={resumePath}
          download="Curriculo-Isabella-Camillo.pdf"
          style={{
            display: "inline-block",
            padding: "7px 11px",
            border: "1px solid #b99bd2",
            borderRadius: "3px",
            background: "#f8f2ff",
            color: "#6e3997",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          {"Baixar meu currículo formal"}
        </a>
      </div>
    </div>
  );
}
let k = "winxp_portfolio_";
function l(a, b) {
  try {
    let c = window.localStorage.getItem(`${k}${a}`);
    if (null === c) return b;
    return JSON.parse(c);
  } catch {
    return b;
  }
}
function m(a, b) {
  try {
    window.localStorage.setItem(`${k}${a}`, JSON.stringify(b));
  } catch {}
}
function Guestbook() {
  const [painting, setPainting] = React.useState(() => l(M, null));
  const [entries, setEntries] = React.useState([]);
  const [name, setName] = React.useState("");
  const [linkType, setLinkType] = React.useState("website");
  const [linkValue, setLinkValue] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [attachPainting, setAttachPainting] = React.useState(Boolean(painting));
  const [status, setStatus] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const apiUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, "");
  const publicKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  React.useEffect(() => {
    if (!apiUrl || !publicKey) return;
    let cancelled = false;
    fetch(`${apiUrl}/rest/v1/guestbook_entries?select=id,name,website,message,drawing_data_url,created_at&order=created_at.desc&limit=50`, {
      headers: { apikey: publicKey, Authorization: `Bearer ${publicKey}` },
    }).then(async (response) => {
      if (!response.ok) throw new Error("Não foi possível carregar as mensagens.");
      return response.json();
    }).then((rows) => {
      if (!cancelled) setEntries(rows.map((row) => ({
        id: row.id,
        name: row.name,
        website: row.website,
        message: row.message,
        drawing: row.drawing_data_url,
        date: new Date(row.created_at).toLocaleString("pt-BR"),
      })));
    }).catch(() => {
      if (!cancelled) setStatus("Não foi possível conectar ao livro de visitas.");
    });
    return () => { cancelled = true; };
  }, [apiUrl, publicKey]);

  async function submitEntry(event) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;
    if (!apiUrl || !publicKey) {
      setStatus("O livro de visitas online ainda precisa ser configurado.");
      return;
    }
    let safeWebsite = null;
    if (linkValue.trim() && linkType === "website") {
      try {
        const parsed = new URL(linkValue.trim());
        if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
        safeWebsite = parsed.href;
      } catch {
        setStatus("Digite um endereço que comece com https:// ou http://.");
        return;
      }
    } else if (linkValue.trim()) {
      const email = linkValue.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("Digite um endereço de e-mail válido.");
        return;
      }
      safeWebsite = `mailto:${email}`;
    }
    const entry = {
      name: name.trim().slice(0, 40),
      website: safeWebsite,
      message: message.trim().slice(0, 500),
      drawing_data_url: null,
    };
    setBusy(true);
    setStatus("Salvando sua mensagem...");
    try {
      if (attachPainting && painting) {
        entry.drawing_data_url = await new Promise((resolve, reject) => {
          const image = new Image();
          image.onload = () => {
            const scale = Math.min(1, 480 / image.width, 260 / image.height);
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            const context = canvas.getContext("2d");
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", 0.78));
          };
          image.onerror = reject;
          image.src = painting;
        });
      }
      const response = await fetch(`${apiUrl}/rest/v1/guestbook_entries?select=id,name,website,message,drawing_data_url,created_at`, {
        method: "POST",
        headers: {
          apikey: publicKey,
          Authorization: `Bearer ${publicKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify(entry),
      });
      if (!response.ok) throw new Error("Não foi possível salvar sua mensagem.");
      const [saved] = await response.json();
      setEntries((current) => [{
        id: saved.id,
        name: saved.name,
        website: saved.website,
        message: saved.message,
        drawing: saved.drawing_data_url,
        date: new Date(saved.created_at).toLocaleString("pt-BR"),
      }, ...current]);
      setName("");
      setLinkValue("");
      setMessage("");
      setStatus("Sua presença foi registrada!");
    } catch (error) {
      setStatus(error.message || "Não foi possível salvar sua mensagem.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="guestbook">
      <div className="guestbookHeading">
        <img src="/icons/desktop-icons/024-wireframe-globe.png" alt="" />
        <div><strong>Marque sua presença</strong><small>Deixe um recado e, se quiser, seu desenho do Paint.</small></div>
      </div>
      <form className="guestbookForm" onSubmit={submitEntry}>
        <label>Seu nome<input value={name} maxLength={40} onChange={(event) => setName(event.target.value)} required /></label>
        <fieldset className="guestbookContact">
          <legend>Site ou e-mail (opcional; abre ao clicar no nome):</legend>
          <div className="guestbookContactChoices">
            <label><input type="radio" name="guestbook-link-type" checked={linkType === "website"} onChange={() => { setLinkType("website"); setLinkValue(""); }} /> Site</label>
            <label><input type="radio" name="guestbook-link-type" checked={linkType === "email"} onChange={() => { setLinkType("email"); setLinkValue(""); }} /> E-mail</label>
          </div>
          <input
            aria-label={linkType === "website" ? "Seu site, opcional" : "Seu e-mail, opcional"}
            type={linkType === "website" ? "url" : "email"}
            placeholder={linkType === "website" ? "https://seusite.com" : "voce@exemplo.com"}
            value={linkValue}
            onChange={(event) => setLinkValue(event.target.value)}
          />
        </fieldset>
        <label>Seu recado<textarea value={message} maxLength={500} onChange={(event) => setMessage(event.target.value)} required placeholder="Escreva uma mensagem..." /></label>
        <div className="guestbookDrawingControls">
          <label className="guestbookAttach">
            <input type="checkbox" checked={attachPainting && Boolean(painting)} disabled={!painting} onChange={(event) => setAttachPainting(event.target.checked)} />
            {painting ? "Anexar meu desenho mais recente do Paint" : "Faça um desenho no Paint para anexá-lo aqui"}
          </label>
          <button className="guestbookRefresh" type="button" onClick={() => { const latest = l(M, null); setPainting(latest); setAttachPainting(Boolean(latest)); }}>Atualizar desenho do Paint</button>
        </div>
        {painting && attachPainting && <img className="guestbookDraft" src={painting} alt="Prévia do desenho que será anexado" />}
        <div className="guestbookSubmitRow"><span role="status">{status || (!apiUrl || !publicKey ? "Configuração do livro online pendente." : "")}</span><button type="submit" disabled={busy}>{busy ? "Salvando..." : "Assinar o livro"}</button></div>
      </form>
      <div className="guestbookEntries">
        {entries.length === 0 ? <p className="guestbookEmpty">Ainda não há mensagens. Seja a primeira pessoa a deixar um recado!</p> : entries.map((entry) => (
          <article className="guestbookEntry" key={entry.id}>
            <header>{entry.website ? <a href={entry.website} target={entry.website.startsWith("mailto:") ? undefined : "_blank"} rel={entry.website.startsWith("mailto:") ? undefined : "noopener noreferrer"}><strong>{entry.name}</strong></a> : <strong>{entry.name}</strong>}<time>{entry.date}</time></header>
            <p>{entry.message}</p>
            {entry.drawing && <img className="guestbookDrawing" src={entry.drawing} alt={`Desenho do Paint enviado por ${entry.name}`} />}
          </article>
        ))}
      </div>
    </div>
  );
}
var calculatorStyles = styles[3135];
let o = "calculator_state_v1",
  p = {
    display: "0",
    expression: "",
    justEvaluated: !1,
  };
function Calculator() {
  let a = l(o, p),
    [d, e] = React.useState(a.display),
    [f, g] = React.useState(a.expression),
    [h, i] = React.useState(a.justEvaluated);
  React.useEffect(() => {
    m(o, {
      display: d,
      expression: f,
      justEvaluated: h,
    });
  }, [d, f, h]);
  let j = (a) => {
      let b = ["+", "-", "*", "/"].includes(a);
      if (h && !b && "." !== a) {
        (g(a), e(a), i(!1));
        return;
      }
      if ((i(!1), "0" === d && "." !== a && !b)) {
        (g(a), e(a));
        return;
      }
      let c = f + a;
      (g(c), e(c));
    },
    k = () => {
      (g(""), e("0"), i(!1));
    };
  return (
    <div className={calculatorStyles.calculatorContainer}>
      <input
        type="text"
        id="calc-display"
        readOnly={!0}
        value={d}
        className={calculatorStyles.display}
      />
      <div className={calculatorStyles.grid}>
        <button type="button" onClick={k} className={calculatorStyles.spanTwo}>
          {"Clear"}
        </button>
        <button
          type="button"
          onClick={() => {
            if (h) return void k();
            if (f.length <= 1) (g(""), e("0"));
            else {
              let a = f.slice(0, -1);
              (g(a), e(a));
            }
          }}
        >
          {"←"}
        </button>
        <button type="button" onClick={() => j("/")}>
          {"/"}
        </button>
        <button type="button" onClick={() => j("7")}>
          {"7"}
        </button>
        <button type="button" onClick={() => j("8")}>
          {"8"}
        </button>
        <button type="button" onClick={() => j("9")}>
          {"9"}
        </button>
        <button type="button" onClick={() => j("*")}>
          {"×"}
        </button>
        <button type="button" onClick={() => j("4")}>
          {"4"}
        </button>
        <button type="button" onClick={() => j("5")}>
          {"5"}
        </button>
        <button type="button" onClick={() => j("6")}>
          {"6"}
        </button>
        <button type="button" onClick={() => j("-")}>
          {"-"}
        </button>
        <button type="button" onClick={() => j("1")}>
          {"1"}
        </button>
        <button type="button" onClick={() => j("2")}>
          {"2"}
        </button>
        <button type="button" onClick={() => j("3")}>
          {"3"}
        </button>
        <button type="button" onClick={() => j("+")}>
          {"+"}
        </button>
        <button
          type="button"
          onClick={() => j("0")}
          className={calculatorStyles.spanTwo}
        >
          {"0"}
        </button>
        <button type="button" onClick={() => j(".")}>
          {"."}
        </button>
        <button
          type="button"
          onClick={() => {
            let a = f || d;
            try {
              let b = a.replace(/[^0-9+\-*/().]/g, "");
              if (!b) return;
              let c = Function(`"use strict"; return (${b})`)(),
                d = String(c);
              (e(d), g(d), i(!0));
            } catch {
              (e("Erro"), g(""), i(!0));
            }
          }}
        >
          {"="}
        </button>
      </div>
    </div>
  );
}
var contactStyles = styles[1760];
function Contact() {
  let [a, d] = React.useState("idle"),
    [e, f] = React.useState({
      name: "",
      email: "",
      message: "",
    }),
    g = (a) => {
      f((b) => ({
        ...b,
        [a.target.name]: a.target.value,
      }));
    };
  return (
    <div className={contactStyles.contactContainer}>
      <div className={contactStyles.headerNotice}>
        <i className="fas fa-envelope-open-text" />
        <span>{"Mande uma mensagem diretamente ao meu inbox!"}</span>
      </div>
      {"success" === a && (
        <div
          className={`${contactStyles.statusBanner} ${contactStyles.success}`}
        >
          <i className="fas fa-check-circle" />
          <span>{"Mensagem enviada! Te respondo em breve."}</span>
        </div>
      )}
      {"error" === a && (
        <div className={`${contactStyles.statusBanner} ${contactStyles.error}`}>
          <i className="fas fa-exclamation-triangle" />
          <span>{"Falha no envio. Por favor tente novamente."}</span>
        </div>
      )}
      <form
        onSubmit={async (a) => {
          (a.preventDefault(), d("submitting"));
          try {
            (
              await fetch("https://formspree.io/f/mpprojoa", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Accept: "application/json",
                },
                body: JSON.stringify(e),
              })
            ).ok
              ? (d("success"),
                f({
                  name: "",
                  email: "",
                  message: "",
                }))
              : d("error");
          } catch {
            d("error");
          }
        }}
        className={contactStyles.form}
      >
        <div className={contactStyles.fieldGroup}>
          <label htmlFor="name">{"Seu nome:"}</label>
          <input
            type="text"
            id="name"
            name="name"
            required={!0}
            value={e.name}
            onChange={g}
            placeholder="Jane Doe"
          />
        </div>
        <div className={contactStyles.fieldGroup}>
          <label htmlFor="email">{"Seu Email:"}</label>
          <input
            type="email"
            id="email"
            name="email"
            required={!0}
            value={e.email}
            onChange={g}
            placeholder="jane@example.com"
          />
        </div>
        <div className={contactStyles.fieldGroup}>
          <label htmlFor="message">{"Mensagem:"}</label>
          <textarea
            id="message"
            name="message"
            required={!0}
            rows={5}
            value={e.message}
            onChange={g}
            placeholder="Escreva sua mensagem aqui..."
          />
        </div>
        <div className={contactStyles.buttonRow}>
          <button
            type="submit"
            disabled={"submitting" === a}
            className={contactStyles.submitBtn}
          >
            {"submitting" === a ? "Enviando..." : "Enviar Mensagem"}
          </button>
        </div>
      </form>
      <img
        src="/images/threestars.png"
        alt="Star"
        className={contactStyles.starAsset}
      />
    </div>
  );
}
let faqItems = content.faq;
var faqStyles = styles[45844];
function FAQ() {
  let [a, d] = React.useState(["1"]);
  return (
    <div className={faqStyles.faqContainer}>
      {faqItems.map((c) => {
        let e = a.includes(c.id);
        return (
          <div className={faqStyles.accordionItem} key={c.id}>
            <button
              type="button"
              className={faqStyles.accordionHeader}
              onClick={() => {
                var a;
                ((a = c.id),
                  (0, g.E)("pageFlip"),
                  d((b) =>
                    b.includes(a) ? b.filter((b) => b !== a) : [...b, a],
                  ));
              }}
              aria-expanded={e}
            >
              <span><FormattedText>{c.question}</FormattedText></span>
              <span className={faqStyles.icon}>{e ? "▲" : "▼"}</span>
            </button>
            {e && (
              <div className={faqStyles.accordionBody}>
                <p><FormattedText>{c.answer}</FormattedText></p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
var minesweeperStyles = styles[87328];
function Minesweeper() {
  let [a, d] = React.useState([]),
    [e, f] = React.useState("playing"),
    [h, i] = React.useState(10),
    [j, k] = React.useState(0),
    l = React.useCallback(() => {
      let a = Array.from(
          {
            length: 9,
          },
          (a, b) =>
            Array.from(
              {
                length: 9,
              },
              (a, c) => ({
                r: b,
                c,
                isMine: !1,
                isRevealed: !1,
                isFlagged: !1,
                neighborMines: 0,
              }),
            ),
        ),
        b = 0;
      for (; b < 10;) {
        let c = Math.floor(9 * Math.random()),
          d = Math.floor(9 * Math.random());
        !a[c][d].isMine && ((a[c][d].isMine = !0), b++);
      }
      for (let b = 0; b < 9; b++)
        for (let c = 0; c < 9; c++) {
          if (a[b][c].isMine) continue;
          let d = 0;
          for (let e = -1; e <= 1; e++)
            for (let f = -1; f <= 1; f++) {
              let g = b + e,
                h = c + f;
              g >= 0 && g < 9 && h >= 0 && h < 9 && a[g][h].isMine && d++;
            }
          a[b][c].neighborMines = d;
        }
      (d(a), f("playing"), i(10), k(0));
    }, []);
  return (
    React.useEffect(() => {
      l();
    }, [l]),
    React.useEffect(() => {
      if ("playing" !== e) return;
      let a = setInterval(() => k((a) => Math.min(999, a + 1)), 1e3);
      return () => clearInterval(a);
    }, [e]),
    (
      <div className={minesweeperStyles.container}>
        <div className={minesweeperStyles.headerBar}>
          <div className={minesweeperStyles.counter}>
            {String(h).padStart(3, "0")}
          </div>
          <button
            type="button"
            className={minesweeperStyles.faceBtn}
            onClick={l}
          >
            {"won" === e ? "😎" : "lost" === e ? "😵" : "🙂"}
          </button>
          <div className={minesweeperStyles.counter}>
            {String(j).padStart(3, "0")}
          </div>
        </div>
        <div className={minesweeperStyles.grid}>
          {a.map((c, j) =>
            c.map((c, k) =>
              c.isRevealed ? (
                <div
                  className={`${minesweeperStyles.cell} ${minesweeperStyles.cellRevealed} ${c.neighborMines > 0 ? minesweeperStyles[`num${c.neighborMines}`] : ""}`}
                  key={`${j}-${k}`}
                >
                  {c.isMine ? "💣" : c.neighborMines > 0 ? c.neighborMines : ""}
                </div>
              ) : (
                <button
                  type="button"
                  className={`${minesweeperStyles.cell} ${minesweeperStyles.cellCovered} ${"playing" !== e ? minesweeperStyles.disabledCell : ""}`}
                  onClick={() =>
                    ((b, c) => {
                      if (
                        "playing" !== e ||
                        a[b][c].isRevealed ||
                        a[b][c].isFlagged
                      )
                        return;
                      a[b][c].isMine && (0, g.E)("mine");
                      let h = a.map((a) =>
                        a.map((a) => ({
                          ...a,
                        })),
                      );
                      if (h[b][c].isMine) {
                        (h.forEach((a) =>
                          a.forEach((a) => {
                            a.isMine && (a.isRevealed = !0);
                          }),
                        ),
                          d(h),
                          f("lost"));
                        return;
                      }
                      let i = [[b, c]];
                      for (h[b][c].isRevealed = !0; i.length > 0;) {
                        let [a, b] = i.shift();
                        if (0 === h[a][b].neighborMines)
                          for (let c = -1; c <= 1; c++)
                            for (let d = -1; d <= 1; d++) {
                              let e = a + c,
                                f = b + d;
                              e >= 0 &&
                                e < 9 &&
                                f >= 0 &&
                                f < 9 &&
                                !h[e][f].isRevealed &&
                                !h[e][f].isFlagged &&
                                ((h[e][f].isRevealed = !0),
                                0 === h[e][f].neighborMines && i.push([e, f]));
                            }
                      }
                      let j = 0;
                      (h.forEach((a) =>
                        a.forEach((a) => {
                          !a.isMine && !a.isRevealed && j++;
                        }),
                      ),
                        d(h),
                        0 === j && (f("won"), (0, g.E)("minewin")));
                    })(j, k)
                  }
                  onContextMenu={(b) =>
                    ((b, c, f) => {
                      if (
                        (b.preventDefault(),
                        "playing" !== e || a[c][f].isRevealed)
                      )
                        return;
                      let g = a.map((a) =>
                          a.map((a) => ({
                            ...a,
                          })),
                        ),
                        j = g[c][f];
                      (!j.isFlagged && h > 0
                        ? ((j.isFlagged = !0), i((a) => a - 1))
                        : j.isFlagged && ((j.isFlagged = !1), i((a) => a + 1)),
                        d(g));
                    })(b, j, k)
                  }
                  onMouseEnter={() => {
                    "playing" === e && (0, g.t)();
                  }}
                  key={`${j}-${k}`}
                >
                  {c.isFlagged ? "🚩" : ""}
                </button>
              ),
            ),
          )}
        </div>
      </div>
    )
  );
}
function MobileNotice() {
  let { closeWindow: a } = desktopContext.useDesktop();
  return (
    <div
      style={{
        padding: "8px",
        textAlign: "center",
      }}
    >
      <p
        style={{
          marginBottom: "14px",
          lineHeight: 1.4,
        }}
      >
        {"This website is best viewed on a desktop."}
      </p>
      <button type="button" onClick={() => a("mobileNotice")}>
        {"OK"}
      </button>
    </div>
  );
}
var musicStyles = styles[12536];
let E = [
  {
    id: "1",
    title: "Aquatic Ambience",
    artist: "scizzie",
    src: "/audio/aquatic-ambience.mp3",
  },
  {
    id: "2",
    title: "Home Menu",
    artist: "alyzea",
    src: "/audio/home-menu.mp3",
  },
  {
    id: "3",
    title: "Frutiger GUI",
    artist: "temcandoanything",
    src: "/audio/frutiger-gui.mp3",
  },
];
function formatTime(a) {
  if (isNaN(a) || 0 === a) return "00:00";
  let b = Math.floor(a / 60),
    c = Math.floor(a % 60);
  return `${b < 10 ? "0" : ""}${b}:${c < 10 ? "0" : ""}${c}`;
}
function MusicPlayer() {
  let a = React.useRef(null),
    d = React.useRef(null),
    e = React.useRef(null),
    f = React.useRef(null),
    g = React.useRef(null),
    h = React.useRef(null),
    i = React.useRef(!1),
    [j, k] = React.useState(0),
    [l, m] = React.useState(!1),
    [n, o] = React.useState(0),
    [p, q] = React.useState(0),
    [r, s] = React.useState(0.2),
    t = E[j],
    u = () => {
      if (!e.current && a.current)
        try {
          let b = new (window.AudioContext || window.webkitAudioContext)(),
            c = b.createAnalyser();
          c.fftSize = 64;
          let d = b.createMediaElementSource(a.current);
          (d.connect(c),
            c.connect(b.destination),
            (e.current = b),
            (f.current = c),
            (g.current = d));
        } catch {}
    };
  React.useEffect(() => {
    let b = a.current;
    if (b)
      if ((o(0), i.current)) {
        (u(),
          e.current && "suspended" === e.current.state && e.current.resume());
        let a = b.play();
        void 0 !== a &&
          a
            .then(() => {
              m(!0);
            })
            .catch((a) => {
              "AbortError" !== a.name && (m(!1), (i.current = !1));
            });
      } else (b.pause(), m(!1));
  }, [j]);
  let v = () => {
    let a = d.current;
    if (!a || 0 === a.offsetWidth || 0 === a.offsetHeight) {
      h.current = requestAnimationFrame(v);
      return;
    }
    let b = a.getContext("2d");
    if (!b) return;
    let c = a.width,
      e = a.height;
    if ((b.clearRect(0, 0, c, e), f.current && l)) {
      let a = f.current.frequencyBinCount,
        d = new Uint8Array(a);
      f.current.getByteFrequencyData(d);
      let g = (c / a) * 1.5,
        h = 0,
        i = b.createLinearGradient(0, e, 0, 0);
      (i.addColorStop(0, "#f379a8"),
        i.addColorStop(0.5, "#7871db"),
        i.addColorStop(1, "#74a7e6"));
      for (let c = 0; c < a; c++) {
        let a = (d[c] / 255) * e;
        ((b.fillStyle = i), b.fillRect(h, e - a, g - 1, a), (h += g));
      }
    } else {
      let a = c / 16;
      for (let c = 0; c < 16; c++)
        ((b.fillStyle = "#003300"), b.fillRect(c * a, e - 2, a - 1, 2));
    }
    h.current = requestAnimationFrame(v);
  };
  React.useEffect(
    () => (
      (h.current = requestAnimationFrame(v)),
      () => {
        h.current && cancelAnimationFrame(h.current);
      }
    ),
    [l],
  );
  let w = (a) => {
    k(a);
  };
  React.useEffect(() => {
    if (a.current) a.current.volume = r;
  }, [r, j]);
  return (
    <div className={musicStyles.playerContainer}>
      <audio
        ref={a}
        src={t.src}
        onTimeUpdate={() => o(a.current?.currentTime || 0)}
        onLoadedMetadata={() => q(a.current?.duration || 0)}
        onEnded={() => {
          ((i.current = !0), k((j + 1) % E.length));
        }}
      />
      <div className={musicStyles.displayScreen}>
        <div className={musicStyles.topInfo}>
          <span className={musicStyles.trackTitle}>
            {j + 1}
            {". "}
            <FormattedText>{t.artist}</FormattedText>
            {" -"} <FormattedText>{t.title}</FormattedText>
          </span>
          <span className={musicStyles.timeDisplay}>
            {formatTime(n)}
            {" / "}
            {formatTime(p)}
          </span>
        </div>
        <div className={musicStyles.visualizerContainer}>
          <canvas
            ref={d}
            width={300}
            height={50}
            className={musicStyles.visualizerCanvas}
          />
        </div>
      </div>
      <div className={musicStyles.controlsRow}>
        <div className={musicStyles.btnGroup}>
          <button
            type="button"
            onClick={() => {
              w((j - 1 + E.length) % E.length);
            }}
            title="Previous Track"
          >
            <i className="fas fa-step-backward" />
          </button>
          <button
            type="button"
            onClick={() => {
              (u(),
                e.current &&
                  "suspended" === e.current.state &&
                  e.current.resume(),
                a.current &&
                  (l
                    ? (a.current.pause(), (i.current = !1), m(!1))
                    : ((i.current = !0),
                      a.current
                        .play()
                        .then(() => m(!0))
                        .catch(() => {
                          (m(!1), (i.current = !1));
                        }))));
            }}
            title={l ? "Pause" : "Play"}
          >
            <i className={`fas ${l ? "fa-pause" : "fa-play"}`} />
          </button>
          <button
            type="button"
            onClick={() => {
              a.current &&
                (a.current.pause(),
                (a.current.currentTime = 0),
                (i.current = !1),
                m(!1),
                o(0));
            }}
            title="Stop"
          >
            <i className="fas fa-stop" />
          </button>
          <button
            type="button"
            onClick={() => {
              w((j + 1) % E.length);
            }}
            title="Next Track"
          >
            <i className="fas fa-step-forward" />
          </button>
        </div>
        <div className={musicStyles.volumeContainer}>
          <i className="fas fa-volume-up" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={r}
            onChange={(b) => {
              let c = parseFloat(b.target.value);
              (s(c), a.current && (a.current.volume = c));
            }}
            aria-label="Volume"
          />
        </div>
      </div>
      <div className={musicStyles.playlistContainer}>
        {E.map((a, c) => (
          <div
            className={`${musicStyles.playlistItem} ${c === j ? musicStyles.activeTrack : ""}`}
            onClick={() => w(c)}
            key={a.id}
          >
            <span>
              {c + 1}
              {". "}
              <FormattedText>{a.artist}</FormattedText>
              {" - "}
              <FormattedText>{a.title}</FormattedText>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
var notepadStyles = styles[78159];
let I = "notepad_text_v1",
  J = `Bem vindo ao Notepad!
Isso é um editor de texto funcional. Você pode:
* Digitar texto
* Fazer anotações rápidas
* Fechar sem perdê-la
Tente escrever alguma coisinha!`;
function Notepad() {
  let [a, d] = React.useState(() => l(I, J));
  return (
    React.useEffect(() => {
      m(I, a);
    }, [a]),
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "4px",
          }}
        />
        <textarea
          id="notepad-text"
          value={a}
          onChange={(a) => d(a.target.value)}
          placeholder="Escreva o que quiser aqui..."
          className={notepadStyles.textarea}
        />
      </div>
    )
  );
}
var paintStyles = styles[5933];
let M = "paint_canvas_data_v1",
  N = [
    "#000000",
    "#404040",
    "#808080",
    "#800000",
    "#c00000",
    "#804000",
    "#808000",
    "#008000",
    "#008040",
    "#008080",
    "#004080",
    "#000080",
    "#400080",
    "#800080",
    "#800040",
    "#5c3317",
    "#ffffff",
    "#e0e0e0",
    "#c0c0c0",
    "#ff0000",
    "#ff8080",
    "#ff8000",
    "#ffff00",
    "#80ff00",
    "#00ff00",
    "#00ff80",
    "#00ffff",
    "#0080ff",
    "#0000ff",
    "#8000ff",
    "#ff00ff",
    "#ff80c0",
  ],
  O = [2, 4, 8, 12];
function Paint() {
  let a = React.useRef(null),
    d = React.useRef(null),
    e = React.useRef(null),
    f = React.useRef([]),
    g = React.useRef(null),
    h = React.useRef(null),
    i = React.useRef(!1),
    j = React.useRef(null),
    k = React.useRef(!1),
    [n, o] = React.useState("pencil"),
    [p, q] = React.useState("#000000"),
    [r, s] = React.useState(2),
    [t, u] = React.useState(!1),
    [v, w] = React.useState(!1),
    x = () => {
      let a = d.current;
      return a ? a.getContext("2d") : null;
    },
    y = React.useCallback(() => {
      let a = x();
      a &&
        (a.save(),
        (a.fillStyle = "#ffffff"),
        a.fillRect(0, 0, a.canvas.width, a.canvas.height),
        a.restore());
    }, []),
    z = React.useCallback(() => {
      let a = d.current;
      a && m(M, a.toDataURL("image/png"));
    }, []),
    A = React.useCallback((a) => {
      (f.current.push(a.getImageData(0, 0, a.canvas.width, a.canvas.height)),
        f.current.length > 20 && f.current.shift(),
        u(f.current.length > 1));
    }, []);
  (React.useEffect(
    () => () => {
      null !== j.current && window.clearTimeout(j.current);
    },
    [],
  ),
    React.useEffect(() => {
      let b = a.current,
        c = d.current;
      if (!b || !c) return;
      let e = c.getContext("2d");
      if (!e) return;
      let g = () => {
          let a = window.getComputedStyle(b),
            c = parseFloat(a.paddingLeft) + parseFloat(a.paddingRight) + 2,
            d = parseFloat(a.paddingTop) + parseFloat(a.paddingBottom) + 2;
          return {
            width: Math.max(50, Math.floor(b.clientWidth - c)),
            height: Math.max(50, Math.floor(b.clientHeight - d)),
          };
        },
        h = (a, b) => {
          if (
            a <= 0 ||
            b <= 0 ||
            (k.current && c.width === a && c.height === b)
          )
            return;
          let d = document.createElement("canvas");
          ((d.width = c.width), (d.height = c.height));
          let g = d.getContext("2d");
          (g && k.current && g.drawImage(c, 0, 0),
            (c.width = a),
            (c.height = b),
            (e.fillStyle = "#ffffff"),
            e.fillRect(0, 0, a, b),
            k.current &&
              (e.drawImage(d, 0, 0),
              f.current.length > 0 &&
                (f.current[f.current.length - 1] = e.getImageData(
                  0,
                  0,
                  a,
                  b,
                ))));
        },
        i = g();
      h(i.width, i.height);
      let j = l(M, null);
      if (j) {
        let a = new Image();
        ((a.onload = () => {
          (e.drawImage(a, 0, 0),
            (f.current = [e.getImageData(0, 0, c.width, c.height)]),
            u(!1),
            (k.current = !0));
        }),
          (a.src = j));
      } else
        ((f.current = [e.getImageData(0, 0, c.width, c.height)]),
          u(!1),
          (k.current = !0));
      let m = new ResizeObserver(() => {
        let { width: a, height: b } = g();
        h(a, b);
      });
      return (m.observe(b), () => m.disconnect());
    }, []));
  let B = (a) => {
      let b = d.current,
        c = b.getBoundingClientRect(),
        e = b.width / c.width,
        f = b.height / c.height;
      return {
        x: (a.clientX - c.left) * e,
        y: (a.clientY - c.top) * f,
      };
    },
    C = (a) => {
      if (!i.current) return;
      (a.stopPropagation(),
        a.currentTarget.hasPointerCapture(a.pointerId) &&
          a.currentTarget.releasePointerCapture(a.pointerId),
        (i.current = !1),
        (g.current = null),
        (h.current = null),
        (e.current = null));
      let b = x();
      (b && A(b), z());
    };
  return (
    <div className={paintStyles.paintContainer}>
      <div className={paintStyles.toolbar}>
        <div className={paintStyles.toolGroup}>
          <button
            type="button"
            title="Pincel"
            aria-label="Pencil"
            className={`${paintStyles.toolButton} ${"pencil" === n ? paintStyles.activeTool : ""}`}
            onClick={() => o("pencil")}
          >
            <i className="fas fa-pencil-alt" />
          </button>
          <button
            type="button"
            title="Preencher cor"
            aria-label="Fill with color"
            className={`${paintStyles.toolButton} ${"fill" === n ? paintStyles.activeTool : ""}`}
            onClick={() => o("fill")}
          >
            <i className="fas fa-fill-drip" />
          </button>
          <button
            type="button"
            title="Borracha"
            aria-label="Eraser"
            className={`${paintStyles.toolButton} ${"eraser" === n ? paintStyles.activeTool : ""}`}
            onClick={() => o("eraser")}
          >
            <i className="fas fa-eraser" />
          </button>
          <button
            type="button"
            title="Linha"
            aria-label="Line"
            className={`${paintStyles.toolButton} ${"line" === n ? paintStyles.activeTool : ""}`}
            onClick={() => o("line")}
          >
            <i className="fas fa-minus" />
          </button>
          <button
            type="button"
            title="Retângulo"
            aria-label="Rectangle"
            className={`${paintStyles.toolButton} ${"rect" === n ? paintStyles.activeTool : ""}`}
            onClick={() => o("rect")}
          >
            <i className="far fa-square" />
          </button>
          <button
            type="button"
            title="Elipse"
            aria-label="Ellipse"
            className={`${paintStyles.toolButton} ${"ellipse" === n ? paintStyles.activeTool : ""}`}
            onClick={() => o("ellipse")}
          >
            <i className="far fa-circle" />
          </button>
        </div>
        <select
          aria-label="Brush size"
          value={r}
          onChange={(a) => s(Number(a.target.value))}
          className={paintStyles.sizeSelect}
        >
          {O.map((a) => (
            <option value={a} key={a}>
              {a}
              {"px"}
            </option>
          ))}
        </select>
        <div className={paintStyles.toolGroup}>
          <button
            type="button"
            onClick={() => {
              (z(),
                w(!0),
                null !== j.current && window.clearTimeout(j.current),
                (j.current = window.setTimeout(() => {
                  w(!1);
                }, 1200)));
            }}
            className={paintStyles.actionButton}
          >
            {"Salvar"}
          </button>
          <button
            type="button"
            onClick={() => {
              let a = x();
              if (!a || f.current.length <= 1) return;
              f.current.pop();
              let b = f.current[f.current.length - 1];
              (b && (y(), a.putImageData(b, 0, 0), z()),
                u(f.current.length > 1));
            }}
            disabled={!t}
            className={paintStyles.actionButton}
          >
            {"Desfazer"}
          </button>
          <button
            type="button"
            onClick={() => {
              let a = x();
              a && (y(), A(a), z());
            }}
            className={paintStyles.actionButton}
          >
            {"Limpar"}
          </button>
          {v && <span>{"Saved"}</span>}
        </div>
      </div>
      <div ref={a} className={paintStyles.workspace}>
        <canvas
          ref={d}
          width={440}
          height={260}
          className={paintStyles.canvas}
          onPointerDown={(a) => {
            a.stopPropagation();
            let b = x();
            if (!b) return;
            let c = B(a);
            if ("fill" === n) {
              (function (a, b, c, d, e = 24) {
                let f,
                  g,
                  h = a.canvas.width,
                  i = a.canvas.height,
                  j = Math.floor(b),
                  k = Math.floor(c);
                if (j < 0 || j >= h || k < 0 || k >= i) return !1;
                let l = a.getImageData(0, 0, h, i),
                  m = l.data,
                  n = (k * h + j) * 4,
                  o = m[n],
                  p = m[n + 1],
                  q = m[n + 2],
                  r = m[n + 3],
                  [s, t, u, v] = [
                    ((g = parseInt(
                      3 === (f = d.replace("#", "")).length
                        ? f
                            .split("")
                            .map((a) => a + a)
                            .join("")
                        : f,
                      16,
                    )) >>
                      16) &
                      255,
                    (g >> 8) & 255,
                    255 & g,
                    255,
                  ];
                if (
                  2 >= Math.abs(o - s) &&
                  2 >= Math.abs(p - t) &&
                  2 >= Math.abs(q - u) &&
                  2 >= Math.abs(r - v)
                )
                  return !1;
                let w = new Uint8Array(h * i),
                  x = [j, k],
                  y = (a) =>
                    Math.abs(m[a] - o) <= e &&
                    Math.abs(m[a + 1] - p) <= e &&
                    Math.abs(m[a + 2] - q) <= e &&
                    Math.abs(m[a + 3] - r) <= e;
                for (; x.length > 0;) {
                  let a = x.pop(),
                    b = x.pop();
                  if (b < 0 || b >= h || a < 0 || a >= i) continue;
                  let c = a * h + b;
                  if (w[c]) continue;
                  let d = 4 * c;
                  y(d) &&
                    ((w[c] = 1),
                    (m[d] = s),
                    (m[d + 1] = t),
                    (m[d + 2] = u),
                    (m[d + 3] = v),
                    x.push(b + 1, a, b - 1, a, b, a + 1, b, a - 1));
                }
                return (a.putImageData(l, 0, 0), !0);
              })(b, c.x, c.y, p) && (A(b), z());
              return;
            }
            (a.currentTarget.setPointerCapture(a.pointerId),
              (e.current = b.getImageData(
                0,
                0,
                b.canvas.width,
                b.canvas.height,
              )),
              (g.current = c),
              (h.current = c),
              (i.current = !0),
              ("pencil" === n || "eraser" === n) &&
                (b.save(),
                (b.fillStyle = "eraser" === n ? "#ffffff" : p),
                b.beginPath(),
                b.arc(c.x, c.y, r / 2, 0, 2 * Math.PI),
                b.fill(),
                b.restore()));
          }}
          onPointerMove={(a) => {
            if (!i.current) return;
            a.stopPropagation();
            let b = x(),
              c = g.current,
              d = h.current;
            if (!b || !c || !d) return;
            let f = B(a);
            if ("pencil" === n || "eraser" === n)
              (b.save(),
                (b.strokeStyle = "eraser" === n ? "#ffffff" : p),
                (b.lineWidth = r),
                (b.lineCap = "round"),
                (b.lineJoin = "round"),
                b.beginPath(),
                b.moveTo(d.x, d.y),
                b.lineTo(f.x, f.y),
                b.stroke(),
                b.restore(),
                (h.current = f));
            else if (e.current) {
              b.putImageData(e.current, 0, 0);
              if (
                (b.save(),
                (b.strokeStyle = "eraser" === n ? "#ffffff" : p),
                (b.lineWidth = r),
                (b.lineCap = "round"),
                (b.lineJoin = "round"),
                "line" === n)
              )
                (b.beginPath(),
                  b.moveTo(c.x, c.y),
                  b.lineTo(f.x, f.y),
                  b.stroke());
              else if ("rect" === n)
                b.strokeRect(c.x, c.y, f.x - c.x, f.y - c.y);
              else if ("ellipse" === n) {
                let a = Math.abs(f.x - c.x) / 2,
                  d = Math.abs(f.y - c.y) / 2,
                  e = Math.min(c.x, f.x) + a,
                  g = Math.min(c.y, f.y) + d;
                (b.beginPath(),
                  b.ellipse(
                    e,
                    g,
                    Math.max(1, a),
                    Math.max(1, d),
                    0,
                    0,
                    2 * Math.PI,
                  ),
                  b.stroke());
              }
              b.restore();
            }
          }}
          onPointerUp={C}
          onPointerCancel={C}
        />
      </div>
      <div className={paintStyles.paletteBar}>
        <div
          className={paintStyles.activeColorBox}
          style={{
            backgroundColor: "eraser" === n ? "#ffffff" : p,
            backgroundImage: "none",
          }}
          title={`Cor selecionada: ${"eraser" === n ? "Eraser (White)" : p}`}
        />
        <div className={paintStyles.swatches}>
          {N.map((a) => {
            let c = p === a && "eraser" !== n;
            return (
              <button
                type="button"
                aria-label={`Color ${a}`}
                className={`${paintStyles.swatch} ${c ? paintStyles.selectedSwatch : ""}`}
                style={{
                  backgroundColor: a,
                  backgroundImage: "none",
                }}
                onClick={() => {
                  (q(a), "eraser" === n && o("pencil"));
                }}
                key={a}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
let projectItems = content.projects;
var projectsStyles = styles[16128];
function Projects() {
  let [a, d] = React.useState(null),
    e = Array.from(new Set(projectItems.map((a) => a.category)));
  return (
    <div className={projectsStyles.projectsContainer}>
      {e.map((a) => {
        let c = projectItems.filter((b) => b.category === a);
        return (
          <div className={projectsStyles.categorySection} key={a}>
            <div className={projectsStyles.categoryHeading}>
              <i className="fas fa-folder-open" />
              <span>{a}</span>
            </div>
            <div className={projectsStyles.grid}>
              {c.map((a) => (
                <div
                  className={projectsStyles.projectTile}
                  onClick={() => {
                    "external" === a.type && a.externalUrl
                      ? window.open(
                          a.externalUrl,
                          "_blank",
                          "noopener,noreferrer",
                        )
                      : d(a);
                  }}
                  key={a.id}
                >
                  <div className={projectsStyles.tileIcon}>
                    {a.thumbnail && "" !== a.thumbnail.trim() ? (
                      <img src={a.thumbnail} alt=<FormattedText>{a.title}</FormattedText> />
                    ) : "external" === a.type ? (
                      <i className="fas fa-external-link-alt" />
                    ) : (
                      <i className="fas fa-folder" />
                    )}
                  </div>
                  <span className={projectsStyles.tileTitle}><FormattedText>{a.title}</FormattedText></span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {a && (
        <div className={projectsStyles.modalBackdrop} onClick={() => d(null)}>
          <div
            className={projectsStyles.detailCardWindow}
            onClick={(a) => a.stopPropagation()}
          >
            <div className={projectsStyles.cardHeader}>
              <span className={projectsStyles.headerTitle}><FormattedText>{a.title}</FormattedText></span>
              <div className={projectsStyles.controls}>
                <button
                  type="button"
                  className={projectsStyles.closeBtn}
                  onClick={() => d(null)}
                  aria-label="Close project view"
                >
                  {"×"}
                </button>
              </div>
            </div>
            <div className={projectsStyles.cardContent}>
              <div className={projectsStyles.projectTitle}><FormattedText>{a.title}</FormattedText></div>
              {a.subtitleTags && (
                <div className={projectsStyles.subtitleTags}>
                 { " " }<FormattedText>{a.subtitleTags.join(" • ")}</FormattedText>
                </div>
              )}
              <div className={projectsStyles.divider} />
              {a.featuredText && (
                <p className={projectsStyles.descriptionText}>
                  <strong><FormattedText>{a.featuredText}</FormattedText></strong>
                </p>
              )}
              {a.description && (
                <p className={projectsStyles.descriptionText}>
                 { " " }<FormattedText>{a.description}</FormattedText>
                </p>
              )}
              {a.mediaUrl && (
                <div className={projectsStyles.mediaContainer}>
                  {"video" === a.mediaType ? (
                    <iframe
                      src={a.mediaUrl}
                      title=<FormattedText>{a.title}</FormattedText>
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen={!0}
                    />
                  ) : (
                    <img src={a.mediaUrl} alt=<FormattedText>{a.title}</FormattedText> />
                  )}
                </div>
              )}
              <div className={projectsStyles.actionsArea}>
                {a.repoUrl && (
                  <a
                    href={a.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={projectsStyles.actionButton}
                  >
                    <i className="fab fa-github" />
                    {" VIEW REPO"}
                  </a>
                )}
                {a.liveUrl && (
                  <a
                    href={a.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={projectsStyles.actionButton}
                  >
                    <i className="fas fa-external-link-alt" />
                    {a.liveButtonText || "VIEW LIVE"}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
var wordGameStyles = styles[7423];
let U = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M", "ENTER", "BACKSPACE"],
];
function makeRange(a) {
  return Array.from(
    {
      length: a,
    },
    (a, b) => b,
  );
}
function GameBanner({ status: a, action: c, actionText: d, children: e }) {
  return (
    <div className={`${wordGameStyles.banner} ${wordGameStyles[a]}`}>
      {e}
      <button type="button" onClick={c}>
        {d}
      </button>
    </div>
  );
}
function GuessResults({ validatedGuesses: a, maxGuesses: c }) {
  return (
    <div className={wordGameStyles.guessResults}>
      {makeRange(c).map((c) => (
        <div className={wordGameStyles.guessRow} key={c}>
          {makeRange(5).map((d) => {
            let e = a[c]?.[d],
              f = e?.status ? wordGameStyles[e.status] : "";
            return (
              <span className={`${wordGameStyles.cell} ${f}`} key={d}>
                {e?.letter || ""}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
function WordInput({
  gameStatus: a,
  tentativeGuess: c,
  setTentativeGuess: d,
  onKeyPress: e,
}) {
  return (
    <form
      onSubmit={(a) => {
        (a.preventDefault(), e("ENTER"));
      }}
      className={wordGameStyles.guessInputWrapper}
    >
      <label htmlFor="guess-input">{"Enter guess:"}</label>
      <input
        id="guess-input"
        type="text"
        required={!0}
        disabled={"running" !== a}
        minLength={5}
        maxLength={5}
        pattern="[a-zA-Z]{5}"
        title="5 letter word"
        value={c}
        onChange={(a) => {
          let b = a.target.value.toUpperCase();
          (b.length !== c.length && (0, g.E)("keyPress"), d(b));
        }}
        autoFocus={!0}
      />
    </form>
  );
}
function WordKeyboard({ validatedGuesses: a, onKeyPress: c }) {
  let d,
    e,
    f =
      ((d = {}),
      (e = {
        correct: 1,
        misplaced: 2,
        incorrect: 3,
      }),
      a.flat().forEach(({ letter: a, status: b }) => {
        let c = d[a];
        (!c || e[b] < e[c]) && (d[a] = b);
      }),
      d);
  return (
    <div className={wordGameStyles.keyboard}>
      {U.map((a, d) => (
        <div className={wordGameStyles.keyboardRow} key={d}>
          {a.map((a) => {
            let d = "ENTER" === a,
              e = "BACKSPACE" === a,
              g = f[a] ? wordGameStyles[f[a]] : "",
              h = d
                ? wordGameStyles.enterKey
                : e
                  ? wordGameStyles.backspaceKey
                  : g;
            return (
              <button
                type="button"
                className={`${wordGameStyles.keyLetter} ${h}`}
                onClick={(b) => {
                  (b.preventDefault(), c(a));
                }}
                key={a}
              >
                {d ? "↩" : e ? "⌫" : a}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
function WordGame({ answer: a, onRestart: d, maxGuesses: e = 6 }) {
  let [f, h] = React.useState("running"),
    [i, j] = React.useState([]),
    [k, l] = React.useState(""),
    m = (b) => {
      if ("running" === f)
        if ("ENTER" === b) {
          if (5 !== k.length) return;
          let b = [...i, k];
          (j(b),
            l(""),
            k === a.toUpperCase()
              ? (h("won"), (0, g.E)("win"))
              : b.length >= e
                ? (h("lost"), (0, g.E)("lose"))
                : (0, g.E)("submit"));
        } else
          "BACKSPACE" === b
            ? ((0, g.E)("keyPress"), l((a) => a.slice(0, -1)))
            : /^[A-Z]$/.test(b) &&
              k.length < 5 &&
              ((0, g.E)("keyPress"), l((a) => a + b));
    };
  function n() {
    (j([]), l(""), h("running"), d && d());
  }
  let o = i.map((b) =>
    (function (a, b) {
      let c = a.toUpperCase(),
        d = b.toUpperCase(),
        e = Array.from(
          {
            length: 5,
          },
          (a, b) => ({
            letter: c[b] || "",
            status: "incorrect",
          }),
        ),
        f = {};
      for (let a = 0; a < 5; a++)
        if (c[a] !== d[a]) {
          let b = d[a];
          f[b] = (f[b] || 0) + 1;
        } else e[a].status = "correct";
      for (let a = 0; a < 5; a++)
        if ("correct" !== e[a].status) {
          let b = c[a];
          f[b] > 0 && ((e[a].status = "misplaced"), f[b]--);
        }
      return e;
    })(b, a),
  );
  return (
    <div className={wordGameStyles.wordleContainer}>
      <h1 className={wordGameStyles.gifTitle}>TERMO</h1>
      <GuessResults validatedGuesses={o} maxGuesses={e} />
      <p className={wordGameStyles.Instructions}>
        {
          "Você pode digitar sua tentativa ou clicar nas letras com o cursor."
        }
      </p>
      <WordInput
        gameStatus={f}
        tentativeGuess={k}
        setTentativeGuess={l}
        onKeyPress={m}
      />
      <WordKeyboard validatedGuesses={o} onKeyPress={m} />
      {"won" === f && (
        <GameBanner status="happy" action={n} actionText="Reiniciar jogo">
          <p>
            <strong>{"Parabéns!"}</strong>
            {" Acertou em"}{" "}
            <strong>
              {1 === i.length ? "1 tentativa" : `${i.length} tentativas`}
            </strong>
            {"."}
          </p>
        </GameBanner>
      )}
      {"lost" === f && (
        <GameBanner status="sad" action={n} actionText="Reiniciar game">
          <p>
            {"Ops! A resposta certa era "}
            <strong>{a}</strong>
            {"."}
          </p>
        </GameBanner>
      )}
    </div>
  );
}
let _ = [
  "AGORA",
  "MUNDO",
  "SOBRE",
  "CORAC",
  "AGUAS",
  "SESSO",
  "QUADRO",
  "MESMO",
  "MUSAS",
  "FESTA",
  "PIANO",
  "BOCAS",
  "MULHER",
  "ACUCA",
  "AMBAR",
  "SONHO",
  "RISOS",
  "TIGRE",
  "TERRA",
  "GRANA",
  "FALAS",
  "SORRI",
  "LIMAO",
  "SULCO",
  "DEPOIS",
  "PEDRA",
  "COISA",
  "LUZES",
  "CONTO",
  "PODER",
  "HOJEI",
  "FAIXA",
  "PERLA",
  "VENENO",
  "PROXY",
  "VOLTA",
  "PAIRAR",
  "DOCEI",
  "ACIMA",
  "FONES",
  "OUTRO",
  "ESPER",
  "MAGIA",
  "FRUTA",
  "RADIO",
  "NOBRE",
  "MELAO",
  "FLOCO",
  "SONOR"
];
function randomWord() {
  const validWords = _.filter((word) => /^[A-Z]{5}$/.test(word));
  return validWords[Math.floor(Math.random() * validWords.length)];
}
var iconStyles = styles[1512];
function DesktopIcon({ id: a, label: c, imgSrc: e }) {
  let {
      selectedIconId: f,
      selectIcon: g,
      openWindow: h,
    } = desktopContext.useDesktop(),
    i = f === a;
  return (
    <div
      className={`${iconStyles.icon} ${i ? iconStyles.selected : ""}`}
      onClick={(b) => {
        (b.stopPropagation(), g(a));
      }}
      onDoubleClick={(b) => {
        (b.stopPropagation(), h(a));
      }}
    >
      <div className={iconStyles.iconImage}>
        <img src={e} alt={c} />
      </div>
      <span className={iconStyles.iconText}>{c}</span>
    </div>
  );
}
var startMenuStyles = styles[49751];
function StartMenu({ onShutdownClick: a }) {
  let {
    isStartMenuOpen: c,
    openWindow: e,
    toggleStartMenu: f,
  } = desktopContext.useDesktop();
  return c ? (
    <div
      className={startMenuStyles.startMenu}
      id="start-menu"
      data-start-menu="true"
    >
      <div className={startMenuStyles.header}>
        <div className={startMenuStyles.avatarFrame}>
          <img src="/icons/desktop-icons/016-heart.png" alt="Admin" />
        </div>
        <span>{"Administrator"}</span>
      </div>
      <div className={startMenuStyles.body}>
        <div className={startMenuStyles.leftColumn}>
          <div className={startMenuStyles.item} onClick={() => e("about")}>
            <img
              src="/icons/desktop-icons/018-contact-bust.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"About Me"}</span>
          </div>
          <div className={startMenuStyles.item} onClick={() => e("faq")}>
            <img
              src="/icons/desktop-icons/136-search-document.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"FAQ"}</span>
          </div>
          <div className={startMenuStyles.item} onClick={() => e("projects")}>
            <img
              src="/icons/desktop-icons/003-folder.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"My Projects"}</span>
          </div>
          <div
            className={`${startMenuStyles.item}`}
            onClick={() => e("contact")}
          >
            <img
              src="/icons/desktop-icons/074-gmail-logo.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"Contact me"}</span>
          </div>
          <div className={startMenuStyles.separator} />
          <div className={startMenuStyles.allPrograms}>
            <span>{"All Programs"}</span>
            <i className="fas fa-play" />
          </div>
        </div>
        <div className={startMenuStyles.rightColumn}>
          <div
            className={`${startMenuStyles.item} ${startMenuStyles.boldItem}`}
            onClick={() => e("minesweeper")}
          >
            <img
              src="/icons/desktop-icons/006-games.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"Minesweeper"}</span>
          </div>
          <div
            className={`${startMenuStyles.item} ${startMenuStyles.boldItem}`}
            onClick={() => e("music")}
          >
            <img
              src="/icons/desktop-icons/005-music.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"Music Player"}</span>
          </div>
          <div
            className={`${startMenuStyles.item} ${startMenuStyles.boldItem}`}
            onClick={() => e("browser")}
          >
            <img
              src="/icons/desktop-icons/024-wireframe-globe.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"Browser"}</span>
          </div>
          <div
            className={`${startMenuStyles.item} ${startMenuStyles.boldItem}`}
            onClick={() => e("notepad")}
          >
            <img
              src="/icons/desktop-icons/093-pencil.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"Notepad"}</span>
          </div>
          <div
            className={`${startMenuStyles.item} ${startMenuStyles.boldItem}`}
            onClick={() => e("paint")}
          >
            <img
              src="/icons/desktop-icons/092-artist-palette.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"Paint"}</span>
          </div>
          <div
            className={`${startMenuStyles.item} ${startMenuStyles.boldItem}`}
            onClick={() => e("wordle")}
          >
            <img
              src="/icons/desktop-icons/141-puzzle-piece.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
            <span>{"Termo"}</span>
          </div>
        </div>
      </div>
      <div className={startMenuStyles.footer}>
        <div
          className={startMenuStyles.footerButton}
          onClick={() => {
            (f(!1), a());
          }}
        >
          <div className={startMenuStyles.actionIcon}>
            <img
              src="/icons/desktop-icons/121-power-button.png"
              alt=""
              className={startMenuStyles.itemIcon}
            />
          </div>
          <span>{"Shut Down"}</span>
        </div>
      </div>
    </div>
  ) : null;
}
var taskbarStyles = styles[3929];
function formatClock(a) {
  let b = a.toLocaleDateString([], {
      month: "numeric",
      day: "numeric",
      year: "2-digit",
    }),
    c = a.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
  return `${b} ${c}`;
}
function Taskbar() {
  let {
      windows: a,
      activeWindowId: e,
      isStartMenuOpen: f,
      toggleStartMenu: g,
      toggleWindowFromTaskbar: h,
    } = desktopContext.useDesktop(),
    [i, j] = React.useState("");
  React.useEffect(() => {
    j(formatClock(new Date()));
    let a = window.setInterval(() => {
      j(formatClock(new Date()));
    }, 1e3);
    return () => window.clearInterval(a);
  }, []);
  let k = Object.values(a).filter((a) => a.isOpen && "mobileNotice" !== a.id);
  return (
    <div className={taskbarStyles.taskbar} data-taskbar="true">
      <div
        className={`${taskbarStyles.startButton} ${f ? taskbarStyles.active : ""}`}
        onClick={(a) => {
          (a.stopPropagation(), g());
        }}
      >
        <i className="fab fa-windows" />
          {"Start"}
      </div>
      <div className={taskbarStyles.items} id="taskbar-items">
        {k.map((a) => {
          let c = e === a.id && !a.isMinimized;
          return (
            <div
              className={`${taskbarStyles.item} ${c ? taskbarStyles.active : ""}`}
              onClick={(b) => {
                (b.stopPropagation(), h(a.id));
              }}
              key={a.id}
            >
              <FormattedText>{a.title}</FormattedText>
            </div>
          );
        })}
      </div>
      <div className={taskbarStyles.clock} id="clock">
        {i || " "}{" "}
      </div>
    </div>
  );
}
var windowStyles = styles[49577];
function DesktopWindow({ windowId: a, canMaximize: e = !0, children: f }) {
  let {
      windows: g,
      activeWindowId: h,
      focusWindow: i,
      closeWindow: j,
      minimizeWindow: k,
      maximizeWindow: l,
      updateWindowPosition: m,
      updateWindowSize: n,
    } = desktopContext.useDesktop(),
    o = g[a],
    p = React.useRef(null),
    [q, r] = React.useState(!1),
    [s, t] = React.useState(!1),
    u = React.useRef({
      x: 0,
      y: 0,
    }),
    v = React.useRef({
      mouseX: 0,
      mouseY: 0,
      width: 0,
      height: 0,
    });
  if (
    (React.useEffect(() => {
      if (!q) return;
      let b = (b) => {
          let c = p.current,
            d = c?.offsetWidth ?? o.size.width,
            e = c?.offsetHeight ?? o.size.height,
            f = b.clientX - u.current.x,
            g = b.clientY - u.current.y;
          m(a, {
            x: Math.max(0, Math.min(f, Math.max(0, window.innerWidth - d))),
            y: Math.max(
              0,
              Math.min(g, Math.max(0, window.innerHeight - e - 28)),
            ),
          });
        },
        c = () => r(!1);
      return (
        window.addEventListener("mousemove", b),
        window.addEventListener("mouseup", c),
        () => {
          (window.removeEventListener("mousemove", b),
            window.removeEventListener("mouseup", c));
        }
      );
    }, [q, m, o.size.height, o.size.width, a]),
    React.useEffect(() => {
      if (!s) return;
      let b = (b) => {
          b.preventDefault();
          let c = b.clientX - v.current.mouseX,
            d = b.clientY - v.current.mouseY,
            e = Math.max(250, window.innerWidth - o.position.x),
            f = Math.max(150, window.innerHeight - o.position.y - 28);
          n(a, {
            width: Math.max(250, Math.min(v.current.width + c, e)),
            height: Math.max(150, Math.min(v.current.height + d, f)),
          });
        },
        c = () => t(!1);
      return (
        window.addEventListener("mousemove", b),
        window.addEventListener("mouseup", c),
        () => {
          (window.removeEventListener("mousemove", b),
            window.removeEventListener("mouseup", c));
        }
      );
    }, [s, n, o.position.x, o.position.y, a]),
    !o || !o.isOpen)
  )
    return null;
  let w = h === a,
    x = {
      ...(o.isMaximized
        ? {
            top: 0,
            left: 0,
            width: "100vw",
            height: "calc(100dvh - 28px)",
            zIndex: o.zIndex,
          }
        : {
            top: `${o.position.y}px`,
            left: `${o.position.x}px`,
            width: `${o.size.width}px`,
            height: `${o.size.height}px`,
            zIndex: o.zIndex,
          }),
      display: o.isMinimized ? "none" : "flex",
    };
  return (
    <div
      ref={p}
      id={`${a}-window`}
      className={`${windowStyles.window} ${w ? windowStyles.active : windowStyles.inactive} ${o.isMaximized ? windowStyles.maximized : ""}`}
      style={x}
      onMouseDown={() => {
        w || i(a);
      }}
    >
      <div
        className={`${windowStyles.dragOverlay} ${q || s ? windowStyles.active : ""}`}
      />
      <div
        className={windowStyles.header}
        onMouseDown={(b) => {
          if (
            b.target.closest('[data-window-controls="true"]') ||
            (i(a), o.isMaximized || window.innerWidth <= 768)
          )
            return;
          let c = p.current?.getBoundingClientRect();
          ((u.current = {
            x: b.clientX - (c ? c.left : o.position.x),
            y: b.clientY - (c ? c.top : o.position.y),
          }),
            b.preventDefault(),
            r(!0));
        }}
      >
        <span className={windowStyles.title}>{o.title}</span>
        <div className={windowStyles.controls} data-window-controls="true">
          <button
            type="button"
            className={windowStyles.button}
            onClick={(b) => {
              (b.stopPropagation(), k(a));
            }}
          >
            {"_"}
          </button>
          {e && (
            <button
              type="button"
              className={windowStyles.button}
              onClick={(b) => {
                (b.stopPropagation(), l(a));
              }}
            >
              {"□"}
            </button>
          )}
          <button
            type="button"
            className={`${windowStyles.button} ${windowStyles.closeBtn}`}
            onClick={(b) => {
              (b.stopPropagation(), j(a));
            }}
          >
            {"×"}
          </button>
        </div>
      </div>
      <div className={windowStyles.content}>{f}</div>
      {!o.isMaximized && (
        <div
          className={windowStyles.resizeHandle}
          aria-hidden="true"
          onMouseDown={(b) => {
            if (o.isMaximized) return;
            (b.stopPropagation(), b.preventDefault(), i(a));
            let c = p.current?.getBoundingClientRect();
            ((v.current = {
              mouseX: b.clientX,
              mouseY: b.clientY,
              width: c ? c.width : o.size.width,
              height: c ? c.height : o.size.height,
            }),
              t(!0));
          }}
        />
      )}
    </div>
  );
}
var desktopStyles = styles[12463];
let an = [
  {
    id: "welcome",
    label: "Welcome",
    imgSrc: "/icons/desktop-icons/031-desktop-monitor.png",
  },
  {
    id: "about",
    label: "About Me",
    imgSrc: "/icons/desktop-icons/018-contact-bust.png",
  },
  {
    id: "faq",
    label: "FAQ",
    imgSrc: "/icons/desktop-icons/136-search-document.png",
  },
  {
    id: "projects",
    label: "My Projects",
    imgSrc: "/icons/desktop-icons/003-folder.png",
  },
  {
    id: "contact",
    label: "Contact",
    imgSrc: "/icons/desktop-icons/074-gmail-logo.png",
  },
  {
    id: "calculator",
    label: "Calculator",
    imgSrc: "/icons/desktop-icons/023-calculator.png",
  },
  {
    id: "notepad",
    label: "Notepad",
    imgSrc: "/icons/desktop-icons/093-pencil.png",
  },
  {
    id: "paint",
    label: "Paint",
    imgSrc: "/icons/desktop-icons/092-artist-palette.png",
  },
  {
    id: "browser",
    label: "Browser",
    imgSrc: "/icons/desktop-icons/024-wireframe-globe.png",
  },
  {
    id: "music",
    label: "Music Player",
    imgSrc: "/icons/desktop-icons/005-music.png",
  },
  {
    id: "minesweeper",
    label: "Minesweeper",
    imgSrc: "/icons/desktop-icons/006-games.png",
  },
  {
    id: "wordle",
    label: "Termo",
    imgSrc: "/icons/desktop-icons/141-puzzle-piece.png",
  },
];
const _exportDesktop = function () {
  let { closeAllMenusAndSelection: a } = desktopContext.useDesktop(),
    [e, g] = React.useState(!1),
    [h, k] = React.useState(() => randomWord());
  return (
    <div
      id="desktop"
      className={desktopStyles.desktop}
      onClick={(b) => {
        let c = b.target;
        c.closest(`.${desktopStyles.desktopIcons}`) ||
          c.closest(`.${windowStyles.window}`) ||
          c.closest('[data-taskbar="true"]') ||
          c.closest('[data-start-menu="true"]') ||
          a();
      }}
    >
      <div className={desktopStyles.desktopIcons}>
        {an.map((a) => (
          <DesktopIcon id={a.id} label={a.label} imgSrc={a.imgSrc} key={a.id} />
        ))}
      </div>
      <DesktopWindow windowId="welcome">
        <Welcome />
      </DesktopWindow>
      <DesktopWindow windowId="about">
        <About />
      </DesktopWindow>
      <DesktopWindow windowId="projects">
        <Projects />
      </DesktopWindow>
      <DesktopWindow windowId="calculator" canMaximize={!1}>
        <Calculator />
      </DesktopWindow>
      <DesktopWindow windowId="notepad">
        <Notepad />
      </DesktopWindow>
      <DesktopWindow windowId="paint">
        <Paint />
      </DesktopWindow>
      <DesktopWindow windowId="browser">
        <Guestbook />
      </DesktopWindow>
      <DesktopWindow windowId="music">
        <MusicPlayer />
      </DesktopWindow>
      <DesktopWindow windowId="minesweeper">
        <Minesweeper />
      </DesktopWindow>
      <DesktopWindow windowId="faq">
        <FAQ />
      </DesktopWindow>
      <DesktopWindow windowId="wordle">
        <WordGame answer={h} onRestart={() => k(randomWord())} />
      </DesktopWindow>
      <DesktopWindow windowId="contact" canMaximize={!1}>
        <Contact />
      </DesktopWindow>
      <DesktopWindow windowId="mobileNotice" canMaximize={!1}>
        <MobileNotice />
      </DesktopWindow>
      {e && (
        <div
          className={`${windowStyles.window} ${windowStyles.active} ${desktopStyles.shutdownModal}`}
        >
          <div className={windowStyles.header}>
            <span className={windowStyles.title}>{"Shut Down Windows"}</span>
            <div className={windowStyles.controls}>
              <button
                type="button"
                className={`${windowStyles.button} ${windowStyles.closeBtn}`}
                onClick={() => g(!1)}
              >
                {"×"}
              </button>
            </div>
          </div>
          <div className={windowStyles.content}>
            <p>
              {"Obrigada por visitar meu portfólio!"}
              <br />
              {"Esse botão não funciona rs."}
              <br />
              {'Mas te deixei meu currículo como "tchauzinho".'}
            </p>
            <br />
            <div className={desktopStyles.shutdownActions}>
              <button type="button" onClick={() => g(!1)}>
                {"OK"}
              </button>
            </div>
          </div>
        </div>
      )}
      <StartMenu
        onShutdownClick={() => {
          g(!0);
          const link = document.createElement("a");
          link.href = resumePath;
          link.download = "Curriculo-Isabella-Camillo.pdf";
          document.body.appendChild(link);
          link.click();
          link.remove();
        }}
      />
      <Taskbar />
    </div>
  );
};
export { _exportDesktop as Desktop };
