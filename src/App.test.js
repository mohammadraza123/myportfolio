import React from "react";
import ReactDOM from "react-dom";
import {act} from "react-dom/test-utils";
import App from "./App";
import {archive, profile, projects} from "./site/content";

it("renders every project and the resume download", () => {
  const div = document.createElement("div");
  act(() => {
    ReactDOM.render(<App />, div);
  });
  [...projects, ...archive].forEach(p => expect(div.textContent).toContain(p.title));
  expect(div.querySelector(`a[download][href="${profile.resume}"]`)).not.toBeNull();
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});
