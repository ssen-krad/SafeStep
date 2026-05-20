# SafeStep

SafeStep is a free, bilingual (English/Hindi), mobile-first digital safety resource kit designed to help women in India protect their digital footprint, secure their devices, and respond to online threats.

## Key Features

- **3-Pillar Resource Kit**: Structured around three core pillars—Prevent (digital privacy basics, account security), Respond (reporting threats, evidence collection), and Recover (legal options, emergency support).
- **Interactive Privacy Quiz**: A 12-question quiz running completely in the browser that generates a personalized digital safety action checklist based on the user's risks.
- **Bilingual Support**: Full English and Hindi localizations to support regional accessibility.
- **Progress Tracker**: An interactive checklist utilizing browser `localStorage` to let users save their progress privately on their own device without leaving a digital footprint.
- **Quick Exit Feature**: A panic button (and Escape key shortcut) that immediately redirects the browser to a neutral page (Google) to protect the user's privacy in unsafe environments.

## Privacy First

- **No Cookies**: SafeStep does not use tracking cookies.
- **No Data Collection**: All progress, checklists, and quiz answers are processed and stored entirely client-side using `localStorage`. No data is sent to external servers.
- **Completely Anonymous**: Users do not need to register or log in to use the platform.

## How to Use

Since SafeStep is built as a fully static website, it can be run locally or hosted on any static hosting provider (GitHub Pages, Vercel, Netlify, etc.) without any backend setup.

1. Clone this repository:
   ```bash
   git clone https://github.com/ssen-krad/SafeStep.git
   ```
2. Open `index.html` in any web browser to view the English version.
3. Access Hindi guides directly via the `hi/` directory or the language toggle on the page.

## Disclaimer

SafeStep is an information resource and provides general digital safety information. The content does not constitute legal or professional advice. If you are in immediate danger, please contact local law enforcement (100) or the Women's Helpline (181).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

We welcome contributions to keep the guides, templates, and resources up to date. Please feel free to open a Pull Request or report issues.
