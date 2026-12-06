"use strict";

/**
 * Assignment 4 - Q4: Custom Form Builder (Forms + Classes)
 *
 * Dynamically builds an HTML form from a field configuration array
 * using innerHTML and extracts entered values via getFormData().
 */

class FormBuilder {
  /**
   * @param {Array<{ type: string, label: string, name?: string, placeholder?: string }>} fields
   * @param {string} [containerId="formContainer"]
   */
  constructor(fields, containerId = "formContainer") {
    this.fields = fields;
    this.containerId = containerId;
    this.formId = `${containerId}_form`;
  }

  /**
   * Generates a safe field name attribute from a field descriptor.
   * @param {{ label: string, name?: string }} field
   * @returns {string}
   */
  getFieldName(field) {
    return (
      field.name ||
      field.label
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
    );
  }

  /**
   * Builds the HTML string for the dynamic form.
   * @returns {string}
   */
  buildFormHTML() {
    const fieldMarkup = this.fields
      .map((field) => {
        const name = this.getFieldName(field);
        const type = field.type || "text";
        const placeholder = field.placeholder || `Enter ${field.label}`;
        return `
          <div class="form-group">
            <label for="${name}">${field.label}</label>
            <input type="${type}" id="${name}" name="${name}" placeholder="${placeholder}" />
          </div>
        `;
      })
      .join("");

    return `
      <form id="${this.formId}">
        ${fieldMarkup}
        <button type="submit">Submit</button>
      </form>
    `;
  }

  /**
   * Renders the generated form into the target DOM container using innerHTML.
   * @param {(data: Record<string, string>) => void} [onSubmitCallback]
   */
  render(onSubmitCallback) {
    if (typeof document === "undefined") {
      throw new Error("render() requires a browser DOM environment.");
    }

    const container = document.getElementById(this.containerId);
    if (!container) {
      throw new Error(`Container element #${this.containerId} not found.`);
    }

    container.innerHTML = this.buildFormHTML();

    const form = document.getElementById(this.formId);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = this.getFormData();
      if (typeof onSubmitCallback === "function") {
        onSubmitCallback(data);
      }
    });
  }

  /**
   * Collects all entered field values from the DOM form as an object.
   * @param {Record<string, string>} [mockValues] Optional values map for Node.js testing
   * @returns {Record<string, string>}
   */
  getFormData(mockValues = null) {
    const formData = {};

    for (const field of this.fields) {
      const name = this.getFieldName(field);
      if (typeof document !== "undefined") {
        const input = document.getElementById(name);
        formData[field.label] = input ? input.value : "";
      } else {
        formData[field.label] = mockValues && name in mockValues ? mockValues[name] : "";
      }
    }

    return formData;
  }
}

const sampleFields = [
  { type: "text", label: "Username" },
  { type: "email", label: "Email Address" },
  { type: "password", label: "Password" },
  { type: "number", label: "Age" },
];

// Browser execution
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const outputEl = document.getElementById("output");
    const builder = new FormBuilder(sampleFields, "formContainer");
    builder.render((data) => {
      outputEl.textContent = JSON.stringify(data, null, 2);
    });
  });
}

// Node.js verification
if (typeof document === "undefined") {
  const builder = new FormBuilder(sampleFields, "formContainer");
  console.log("=== Generated Form HTML ===");
  console.log(builder.buildFormHTML().trim());

  const simulatedData = builder.getFormData({
    username: "bhavishya_dev",
    email_address: "bhavishya@example.com",
    password: "Secret@99",
    age: "22",
  });
  console.log("\n=== Simulated getFormData() Output ===");
  console.log(simulatedData);
}
