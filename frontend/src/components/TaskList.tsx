import React from 'react';
import { Item, ListView, ActionButton, Flex, Text } from '@adobe/react-spectrum';
import { useQuery, useMutation } from '@apollo/client/react';
import { GET_ALL_TASKS, UPDATE_TASK_STATUS } from '../graphql/queries';

export default function TaskList() {
  const { data, loading, error } = useQuery(GET_ALL_TASKS);
  const [updateTaskStatus] = useMutation(UPDATE_TASK_STATUS);

  if (loading) return <Text>Loading tasks...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;

  const tasks = data?.allTasks ?? [];

  const toggleStatus = async (task: any) => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    try {
      await updateTaskStatus({
        variables: {
          id: task.id,
          status: newStatus,
        },
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ListView aria-label="tasks-list">
      {tasks.map((task: any) => (
        <Item key={task.id}>
          <Flex direction="row" alignItems="center" gap="size-100">
            <Text>{task.title} — {task.description}</Text>
            <ActionButton onPress={() => toggleStatus(task)}>
              {task.status === 'Pending' ? 'Mark Completed' : 'Mark Pending'}
            </ActionButton>
          </Flex>
        </Item>
      ))}
    </ListView>
  );
}
