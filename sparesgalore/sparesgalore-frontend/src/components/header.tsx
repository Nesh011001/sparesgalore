export default function Header() {
  return (
    <header style={styles.header}>
      <h1>
        Spares<span>Galore</span>
      </h1>
      <nav>
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/contact">Contact</a>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "var(--black)",
    color: "var(--white)",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};
