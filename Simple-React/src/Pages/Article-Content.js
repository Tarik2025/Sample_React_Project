const articles = [
  {
    id: 1,
    name: "react-introduction",
    author: "Dan Wilson",
    title: "Introduction to React",
    content: [
      "React is one of the most popular JavaScript libraries for building user interfaces. It was developed by Facebook to help developers create fast, interactive, and scalable web applications.",
      "Unlike traditional web development approaches where developers manually update the DOM, React uses a Virtual DOM to efficiently update only the parts of the user interface that have changed.",
      "React follows a component-based architecture, which means applications are built using small, reusable pieces of code called components. This makes projects easier to maintain and scale.",
      "Today, React is widely used by companies such as Meta, Netflix, Airbnb, and many others to create high-performance web applications."
    ]
  },
  {
    id: 2,
    name: "react-components",
    author: "Sarah Johnson",
    title: "Understanding React Components",
    content: [
      "Components are the core building blocks of React applications. Everything you see in a React application can be divided into components, such as navigation bars, buttons, forms, and footer sections.",
      "React components help developers write reusable code. Instead of creating the same user interface multiple times, developers can create a component once and use it throughout the application.",
      "Components can receive data through props, which allows them to display dynamic content. This makes applications more flexible and easier to manage.",
      "There are two main types of components in React: functional components and class components. Functional components are now preferred because they are simpler and work seamlessly with React Hooks."
    ]
  },
  {
    id: 3,
    name: "react-state",
    author: "Michael Brown",
    title: "Managing State in React",
    content: [
      "State is a special object in React that stores data related to a component. Unlike props, state can change over time based on user interactions or application events.",
      "For example, when a user clicks a button to increase a counter, React updates the state and automatically re-renders the component with the new value.",
      "The useState Hook is commonly used for managing state in functional components. It provides a simple and efficient way to store and update data.",
      "Proper state management is important because it allows applications to remain dynamic and responsive, providing a better user experience."
    ]
  },
  {
    id: 4,
    name: "react-hooks",
    author: "Emily Davis",
    title: "Getting Started with React Hooks",
    content: [
      "React Hooks were introduced in React 16.8 and changed the way developers build React applications. Hooks allow functional components to use state and lifecycle features without writing class components.",
      "The useState Hook is used to manage component state, while useEffect is used for handling side effects such as API calls, subscriptions, and DOM updates.",
      "Other useful Hooks include useContext for sharing data across components, useReducer for managing complex state logic, and useRef for accessing DOM elements directly.",
      "Hooks encourage cleaner code and make it easier to reuse logic between components, resulting in more maintainable applications."
    ]
  },
  {
    id: 5,
    name: "react-router",
    author: "David Wilson",
    title: "Navigation with React Router",
    content: [
      "React Router is the standard library used for client-side routing in React applications. It allows users to navigate between different pages without refreshing the browser.",
      "Using React Router, developers can define routes that map URLs to specific components. This creates a smooth and fast navigation experience.",
      "Dynamic routes allow applications to display different content based on URL parameters. For example, '/articles/react-hooks' can display a detailed article about React Hooks.",
      "Modern React Router provides powerful features including nested routes, route loaders, error handling, and programmatic navigation, making it an essential tool for building large React applications."
    ]
  }
];

export default articles;