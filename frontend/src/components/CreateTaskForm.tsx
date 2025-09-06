import React, { useState } from 'react';
import { Button, TextField, View } from '@adobe/react-spectrum';
import { useMutation } from '@apollo/client/react';
import { CREATE_TASK, GET_ALL_TASKS } from '../graphql/queries';

export default function CreateTaskForm({ onCreated }: { onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [createTask, { loading }] = useMutation(CREATE_TASK, {
    // Update the Apollo cache to include the new task
    refetchQueries: [{ query: GET_ALL_TASKS }],
    onCompleted: () => {
      setTitle('');
      setDescription('');
      onCreated();
    },
    onError: (err) => console.error(err),
  });

  const handleCreate = () => {
    if (!title) return;
    createTask({ variables: { title, description } });
  };

  return (
    <View gap="size-100" marginTop="size-200">
      <TextField label="Title" value={title} onChange={setTitle} />
      <TextField label="Description" value={description} onChange={setDescription} />
      <Button variant="cta" onPress={handleCreate} isDisabled={!title || loading}>
        Add Task
      </Button>
    </View>
  );
}
