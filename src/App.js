import React, { Component } from "react";
import TodoApp from "./component/todoapp/TodoApp";
import About from "./component/todoapp/about/About";
import Header from "./component/todoapp/header/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export class App extends Component {
  render() {
    return (
      <Router>
        <Header />
        <Routes>
          <Route path="/" exact element={<TodoApp />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    );
  }
}

export default App;
