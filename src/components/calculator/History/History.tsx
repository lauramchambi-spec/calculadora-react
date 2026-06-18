import type { Operation } from '../../../types/calculator';
import styles from './History.module.css';

interface HistoryProps {
  operations: Operation[];
}

function History({ operations }: HistoryProps) {
  return (
    <div className={styles.history}>
      <h3 className={styles.title}>Historial</h3>

      <ul className={styles.list}>
        {operations.map((op) => (
          <li key={op.id} className={styles.item}>
            {op.expression} = {op.result}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default History;