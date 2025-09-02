import React from "react";
import { AuthProvider } from "./context/AuthContext";
import { BooksProvider } from "./context/BooksContext";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./app/_layout";
import Home from "./app/index";

export default function App() {
  return (
    <AuthProvider>
      <BooksProvider>
        <ThemeProvider>
          <Layout>
            <Home />
          </Layout>
        </ThemeProvider>
      </BooksProvider>
    </AuthProvider>
  );
}
