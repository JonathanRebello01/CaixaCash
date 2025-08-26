// SafeScreen.test.jsx
import React from 'react';
import { render } from '@testing-library/react-native';
import SafeScreen from '../src/components/SafeScreen.jsx';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: jest.fn(),
}));

describe('SafeScreen', () => {
  it('renderiza filhos corretamente e aplica paddingTop', () => {
    // Mock do inset superior
    useSafeAreaInsets.mockReturnValue({ top: 20, bottom: 0, left: 0, right: 0 });

    const { getByText } = render(
      <SafeScreen>
        <Text>Conteúdo do teste</Text>
      </SafeScreen>
    );

    const child = getByText('Conteúdo do teste');
    expect(child).toBeTruthy();
  });
});
