import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import App from './components/app/app';

test('deleting a middle task preserves its neighbors and their state', () => {
  const { getByText, queryByText } = render(<App />);
  fireEvent.click(getByText('Have a lunch'));
  const middle = getByText('Make Awesome App').closest('.todo-list-item');
  fireEvent.click(middle.querySelector('.btn-outline-danger'));
  expect(queryByText('Make Awesome App')).toBeNull();
  expect(getByText('Drink Coffee')).toBeTruthy();
  expect(getByText('Have a lunch').closest('.todo-list-item').classList.contains('done')).toBe(true);
});

test('adding a task leaves existing tasks intact', () => {
  const { container, getByText } = render(<App />);
  const count = () => container.querySelectorAll('.todo-list-item').length;
  const before = count();
  fireEvent.click(getByText('Add Item'));
  expect(count()).toBe(before + 1);
  expect(getByText('Hello World')).toBeTruthy();
  expect(getByText('Make Awesome App')).toBeTruthy();
});
