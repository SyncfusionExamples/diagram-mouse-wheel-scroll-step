# Mouse Wheel Scroll Step – Syncfusion Angular Diagram

This sample demonstrates how to control the distance a diagram scrolls for each mouse wheel notch using a warehouse floor plan with rulers.

## Action Description

This sample shows how to control the distance the diagram scrolls for each mouse wheel notch on a warehouse floor plan.

Select a value from the **Scroll step** dropdown (10, 25, 50, 100, or 200 px), then use the mouse wheel to scroll. The rulers move in exact steps, such as 50, 100, and 150.

Hold **Shift** to scroll horizontally and **Ctrl** to zoom.

## Description

The `mouseWheelScrollStep` property of `scrollSettings` specifies, in pixels, how far the diagram scrolls for each mouse wheel notch.

In this sample:

- The **Scroll step** dropdown dynamically updates the `mouseWheelScrollStep` property at runtime.
- The `scrollChange` event updates the horizontal and vertical scroll offsets displayed in the property panel.
- Rulers are enabled using `rulerSettings.showRulers`, making each scroll step visible.

### Mouse Wheel Interactions

| Input | Action |
|---|---|
| Mouse wheel | Vertical scroll |
| Shift + mouse wheel | Horizontal scroll |
| Ctrl + mouse wheel | Zoom |

## Run

Install the dependencies:

`npm install`

Start the Angular application:

`npm start`

The application runs at:

`http://localhost:4200`

To build the project:

`npm run build`

The build output is generated in the `dist/` directory.

## Project Structure

- **`src/main.ts`**: Bootstraps `AppComponent`.
- **`src/styles.css`**: Contains Fluent 2 theme imports and page styles.
- **`src/app/app.component.ts`**: Defines the application shell.
- **`src/app/mouse-wheel-scroll-step/`**:
  - `mouse-wheel-scroll-step.component.ts`: Diagram data and scroll step logic.
  - `mouse-wheel-scroll-step.component.html`: Diagram, property panel, and description.
  - `mouse-wheel-scroll-step.component.css`: Component-specific styles.

## Notes

### Scroll Step (Local Testing)

The new `scrollSettings` property lines are currently commented out.

1. Add the local `@syncfusion/ej2-diagrams` and `@syncfusion/ej2-angular-diagrams` packages containing the feature.
2. Search for `TODO: scroll step` in `mouse-wheel-scroll-step.component.ts`.
3. Uncomment the relevant lines in both locations.

**Note:** `mouseWheelScrollStep` is currently a placeholder property name. Update the property name and HTML description if the final API differs.

### License

Uncomment `registerLicense` in `main.ts` and provide your Syncfusion license key to remove the trial banner.

---

**Built with:** Angular 20 and Syncfusion Essential JS 2 v35.2.
