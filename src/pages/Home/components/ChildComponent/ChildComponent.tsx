import css from "./ChildComponent.module.css";

export function ChildComponent() {
  return (
    <div className={css.child}>
      <h3>I am a child!</h3>
    </div>
  );
}
