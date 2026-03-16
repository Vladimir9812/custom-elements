import { createRoot } from 'react-dom/client';
import { App } from './core/App';
import styles from 'virtual:css-resolve';

class WidgetElement extends HTMLElement {
  private root?: ReturnType<typeof createRoot>;

  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });

    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    shadow.appendChild(styleElement);

    this.root = createRoot(shadow);
    this.root.render(<App />);
  }

  disconnectedCallback() {
    this.root?.unmount();
  }
}

customElements.define('widget-element', WidgetElement);
