# Mouse Wheel Scroll Step – Syncfusion Angular Diagram

This sample shows how far the diagram scrolls for each mouse wheel notch, using a warehouse floor plan with rulers.
Pick a value in the **Scroll step** dropdown (10, 25, 50, 100 or 200 px), then scroll. The rulers move in exact
steps, for example 50, 100, 150.

| Input | Action |
|---|---|
| Mouse wheel | Vertical scroll |
| Shift + mouse wheel | Horizontal scroll |
| Ctrl + mouse wheel | Zoom |

## Run

```bash
npm install
npm start          # ng serve --open → http://localhost:4200
```

Build: `npm run build` (output in `dist/`).

## Project structure

```
src/
├── main.ts                                   # bootstraps AppComponent
├── styles.css                                # Fluent 2 theme imports + page styles
└── app/
    ├── app.component.ts                      # page shell
    └── mouse-wheel-scroll-step/
        ├── mouse-wheel-scroll-step.component.ts    # diagram data, scroll step logic
        ├── mouse-wheel-scroll-step.component.html  # diagram + property panel + description
        └── mouse-wheel-scroll-step.component.css
```

## Notes

- **Scroll step (local testing):** the new `scrollSettings` property lines are commented out. Add the local
  `@syncfusion/ej2-diagrams` / `@syncfusion/ej2-angular-diagrams` packages that contain the feature, then search
  `mouse-wheel-scroll-step.component.ts` for `TODO: scroll step` and uncomment the lines (2 places).
  `mouseWheelScrollStep` is a placeholder name; rename it (and in the HTML description) if the final API differs.
- **License:** uncomment `registerLicense` in `main.ts` and add your key to remove the trial banner.

Built with Angular 20 and Syncfusion Essential JS 2 v35.2.
