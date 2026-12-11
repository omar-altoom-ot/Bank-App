import React from 'react';

export default function About() {
  return (
    <main className="wrap">
      <section className="card">
        <h2>About Bank App</h2>
        <p>Bank App is a React learning project for viewing, adding, and deleting sample customer accounts.</p>
        <p>React Router handles navigation. React Context shares account data across pages,
          and Axios connects the app to the JSON Server API. Changes are saved in the local database.</p>
      </section>
    </main>
  );
}
