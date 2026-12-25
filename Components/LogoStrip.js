import React from "react";
import logos from "../data/logos";
import styles from "../styles/LogoStrip.module.css";

const List = (props) => (
  <ul {...props}>
    {logos.map((logo) => (
      <li key={logo.id}>
        <svg aria-hidden="true">
          <use href={`/logos.svg#${logo.id}`} />
        </svg>
        {logo.name}
      </li>
    ))}
  </ul>
);

// Moves with CSS alone, so the pause box also works without JavaScript.
const LogoStrip = () => (
  <div className={styles.strip}>
    <div className={styles.window}>
      <div className={styles.track}>
        <List />
        {/* The second copy makes the loop seamless. */}
        <List aria-hidden="true" />
      </div>
    </div>
    <label className={`wrap ${styles.pause}`}>
      <input type="checkbox" />
      Pause the logos
    </label>
  </div>
);

export default LogoStrip;
