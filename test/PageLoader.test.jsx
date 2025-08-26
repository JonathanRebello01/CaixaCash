// PageLoader.test.jsx
import React from 'react';
import { render } from '@testing-library/react-native';
import PageLoader from '../src/components/PageLoader.jsx';

describe('PageLoader', () => {
  it('renderiza o ActivityIndicator', () => {
    const { getByTestId } = render(<PageLoader />);
    const loader = getByTestId('page-loader');
    expect(loader).toBeTruthy();
  });
});
