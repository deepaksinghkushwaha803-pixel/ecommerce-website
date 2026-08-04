import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Checkout from '../pages/Checkout';

describe('Checkout page', () => {
  test('renders Checkout heading', () => {
    render(
      <MemoryRouter>
        <Checkout cart={[]} totalAmount={0} clearCart={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText(/checkout/i)).toBeInTheDocument();
  });
});
