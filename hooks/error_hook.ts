import { useState } from 'react';

export const useErrorState = () => {
  return useState({ error: false, title: '', description: '' });
};
