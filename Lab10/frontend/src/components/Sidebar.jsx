import { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && (
          <div className="brand">
            <h1>Blog.</h1>
            <span>Write. Save. Publish.</span>
          </div>
        )}

        <button
          className="sidebar-toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={
            collapsed
              ? "Expand sidebar"
              : "Collapse sidebar"
          }
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      <nav className="navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span className="nav-icon">⌂</span>

          {!collapsed && (
            <span>Home</span>
          )}
        </NavLink>

        <NavLink
          to="/create"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span className="nav-icon">＋</span>

          {!collapsed && (
            <span>Create</span>
          )}
        </NavLink>

        <NavLink
          to="/archive"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span className="nav-icon">▤</span>

          {!collapsed && (
            <span>My Blogs</span>
          )}
        </NavLink>
      </nav>

      {!collapsed && (
        <div className="sidebar-bottom">
          <p>Blog Management</p>
          <span>Local MongoDB</span>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;