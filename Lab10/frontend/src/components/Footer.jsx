function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} Blog.
      </span>

      <span>
        Built with React, Express & MongoDB
      </span>
    </footer>
  );
}

export default Footer;