import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [ "passenger", "template" ]
  static values = { count: { type: Number, default: 1 }}

  connect() {
    this.index = 0
    for (let i = 0; i < this.countValue; i++) {
      this.addPassenger()
    }
  }

  addPassenger() {
    if (this.index < 4) {
      const html = this.templateTarget.innerHTML.replaceAll("NEW_RECORD", this.index++)
      this.templateTarget.insertAdjacentHTML("beforebegin", html)
    }
  }

  removePassenger() {
    if (this.passengerTargets.length > 1) {
      this.passengerTargets.at(-1).remove()
      this.index--
    }
  }
}