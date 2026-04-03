import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';

import Post from '../Components/Post/Post';

const renderWithStore = (ui) => {
  const store = createStore(() => ({
    authReducer: {
      authData: {
        user: {
          _id: 'u1',
        },
      },
    },
  }));

  return render(<Provider store={store}>{ui}</Provider>);
};

describe('Post', () => {
  it('renders cloud media URLs directly', () => {
    renderWithStore(
      <Post
        data={{
          _id: 'p1',
          likes: [],
          image: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
          desc: 'Sample',
          name: 'User',
        }}
      />,
    );

    expect(screen.getByAltText('post media')).toBeInTheDocument();
  });
});
