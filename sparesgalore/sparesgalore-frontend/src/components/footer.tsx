export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div>
        <strong>Contact</strong>
        <p>Email: support@sparesgalore.com</p>
        <p>Phone: +27 11 123 4567</p>
      </div>

      <div>
        <p>
          © {new Date().getFullYear()} SparesGalore.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "var(--black)",
    color: "var(--white)",
    padding: "2rem",
    display: "flex",
    justifyContent: "space-between",
    marginTop: "auto",
  },
};
