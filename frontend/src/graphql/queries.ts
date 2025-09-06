import { gql } from '@apollo/client';

// Query all tasks
export const GET_ALL_TASKS = gql`
  query GetAllTasks {
    allTasks {
      id
      title
      description
      status
    }
  }
`;

// Create a task
export const CREATE_TASK = gql`
  mutation CreateTask($title: String!, $description: String) {
    createTask(input: { title: $title, description: $description }) {
      id
      title
      description
      status
    }
  }
`;

// Update task status
export const UPDATE_TASK_STATUS = gql`
  mutation UpdateTaskStatus($id: ID!, $status: TaskStatus!) {
    updateTaskStatus(input: { id: $id, status: $status }) {
      id
      status
    }
  }
`;
