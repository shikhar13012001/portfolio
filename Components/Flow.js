import React from "react";
import styles from "../styles/Case.module.css";

// Columns of nodes joined by connectors. A bar across a connector always means
// "this can be stopped here".
export default function Flow({ columns, gates = [], note }) {
  return (
    <>
      <div className={styles.flow}>
        {columns.map((nodes, i) => (
          <React.Fragment key={nodes[0].name}>
            {i > 0 ? (
              <div className={styles.link} aria-hidden="true">
                {gates[i - 1] ? <i /> : null}
              </div>
            ) : null}
            <div className={styles.stage}>
              {nodes.map((node) => (
                <div className={styles.node} key={node.name}>
                  <strong>{node.name}</strong>
                  <span>{node.note}</span>
                </div>
              ))}
            </div>
          </React.Fragment>
        ))}
      </div>
      {note ? (
        <p className={styles.key}>
          <i aria-hidden="true" />
          {note}
        </p>
      ) : null}
    </>
  );
}
