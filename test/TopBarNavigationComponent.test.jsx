// TopBarNavigationComponent.test.jsx
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import TopBarNavigationComponent from '../src/components/TopBarNavigatiomComponent.jsx';

describe('TopBarNavigationComponent', () => {
  it('renderiza o título padrão corretamente', () => {
    const { getByText } = render(<TopBarNavigationComponent />);
    expect(getByText('CaixaCash')).toBeTruthy();
  });

  it('renderiza título passado por props', () => {
    const { getByText } = render(<TopBarNavigationComponent title="Meu App" />);
    expect(getByText('Meu App')).toBeTruthy();
  });

  it('chama funções onMenuPress e onCartPress ao clicar nos botões', () => {
    const menuMock = jest.fn();
    const cartMock = jest.fn();

    const { getAllByRole } = render(
      <TopBarNavigationComponent onMenuPress={menuMock} onCartPress={cartMock} />
    );

    const buttons = getAllByRole('button'); // Os dois TouchableOpacity
    fireEvent.press(buttons[0]); // Menu
    fireEvent.press(buttons[1]); // Cart

    expect(menuMock).toHaveBeenCalledTimes(1);
    expect(cartMock).toHaveBeenCalledTimes(1);
  });
});
