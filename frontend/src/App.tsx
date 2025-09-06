import React, { useCallback } from 'react';
import { Provider, defaultTheme, View, Heading } from '@adobe/react-spectrum';
import CreateTaskForm from './components/CreateTaskForm';
import TaskList from './components/TaskList';

export default function App() {
  const reload = useCallback(() => window.location.reload(), []);
  return (<Provider theme={defaultTheme}><View padding="size-200"><Heading level={1}>Tasks</Heading><CreateTaskForm onCreated={reload} /><TaskList /></View></Provider>);
}