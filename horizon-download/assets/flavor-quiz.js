// Hämta basklassen Component från temats egna kod.
import { Component } from "@theme/component";

/**
 * Autocomplete och typkontroll.
 *
 * @typedef {object} FlavorQuizRefs
 * @property {HTMLFormElement} form
 * @property {HTMLFieldSetElement} step1
 * @property {HTMLFieldSetElement} step2
 * @property {HTMLElement} resultArea
 * @property {HTMLElement[]} results
 *
 * @extends {Component<FlavorQuizRefs>}
 */

// Extends för att funktionen ska kunna ärva från temat
class FlavorQuizComponent extends Component {
  requiredRefs = ["form", "step1", "step2", "resultArea", "results"];

  //Plocka ut element som behövs från this.ref
  nextStep() {
    const { form, step1, step2 } = this.refs;
    const firstRadio = step1.querySelector('input[name="q1"]');

    // Inget valt? Visa webbläsarens "Välj ett alternativ"-meddelande
    if (!form.elements.namedItem("q1").value) {
      firstRadio?.reportValidity();
      return;
    }

    step1.hidden = true;
    step2.hidden = false;
    step2.querySelector("input")?.focus();
  }

  /** @param {SubmitEvent} event */
  showResult(event) {
    event.preventDefault();

    const { form, resultArea, results } = this.refs;
    const data = new FormData(form);
    const key = `${data.get("q1")}-${data.get("q2")}`;

    for (const result of results) {
      result.hidden = result.dataset.result !== key;
    }

    form.hidden = true;
    resultArea.hidden = false;
    resultArea.querySelector(`[data-result="${key}"] h3`)?.focus();
  }

  /** Börja om från fråga 1 */
  restart() {
    const { form, step1, step2, resultArea, results } = this.refs;

    form.reset();
    for (const result of results) result.hidden = true;
    resultArea.hidden = true;
    step2.hidden = true;
    step1.hidden = false;
    form.hidden = false;
    step1.querySelector("input")?.focus();
  }
}

if (!customElements.get("flavor-quiz-component")) {
  customElements.define("flavor-quiz-component", FlavorQuizComponent);
}
