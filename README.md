# 👨‍💻 Ivan Zlatinov | Portfolio

My personal portfolio: a full-stack developer building AI assistants with .NET, React and Azure, with a security-first mindset

**Live site:** *[ivanzlatinov1.github.io/portfolio](https://ivanzlatinov1.github.io/portfolio/)*

---

## Sections

| Section | Description |
|---|---|
|`About` | Who I am, what I do now and how to reach me |
|`Ask` | Answers questions about my work, and checks a pasted job description against my skills |
|`Career` | My roles, the projects behind them and my education |
|`Metrics` | Three results, with where each number comes from |
|`Approach` | Six-step workflow reflecting how I think about building software |
|`Skills` | Technical skills, with the ones from my current work marked |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Icons | FontAwesome |
| Fonts | JetBrains Mono and Atkinson Hyperlegible Next, self-hosted (SIL OFL) |
| Deployment | GitHub Pages |

---

## Editing the content

All text lives in `src/content`, so no component needs to change:

| File | What it holds |
|---|---|
|`profile.ts` | Name, intro, status and links |
|`career.ts` | Roles, projects, education, metrics and workflow steps |
|`skills.ts` | Skills for the Skills section and the job description check |
|`knowledge.ts` | The notes behind the `Ask` section |

The `Ask` section runs in the browser. It matches a question to the notes and says so when none fits, so it needs no API key, server or AI model.

```bash
npm run dev    # local preview
npm test       # checks the Ask section against its test questions (Node 22.18 or newer)
npm run lint
npm run build
```

---

## Contact

| | |
|---|---|
| Email | ivanzlatinov006@gmail.com |
| LinkedIn | [linkedin.com/in/ivanzlatinov1](https://www.linkedin.com/in/ivanzlatinov1) |
