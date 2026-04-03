import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import App from './App';

const renderApp = (route = '/auth') => {
  const store = createStore(() => ({
    authReducer: {
      authData: null,
    },
  }));

  render(
    <HelmetProvider>
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>
          <App />
        </MemoryRouter>
      </Provider>
    </HelmetProvider>,
  );
};

test('renders auth route for logged out users', () => {
  renderApp('/auth');
  const signUpElements = screen.getAllByText(/sign up/i);
  expect(signUpElements.length).toBeGreaterThan(0);
});
