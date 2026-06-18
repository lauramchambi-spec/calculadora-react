import styles from './Display.module.css';

interface DisplayProps {
  value: string;
}

function Display({ value }: DisplayProps) {
  return (
    <div className={styles.display}>
      {value}
    </div>
  );
}

export default Display;