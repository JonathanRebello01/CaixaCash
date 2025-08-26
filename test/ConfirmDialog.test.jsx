// ConfirmDialog.test.jsx
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ConfirmDialog } from '../src/components/ConfirmDialog.jsx';

describe('ConfirmDialog', () => {
  const title = 'Título do teste';
  const message = 'Mensagem de teste';
  const onConfirm = jest.fn();
  const onOpenChange = jest.fn();

  it('renderiza corretamente quando open é true', () => {
    const { getByText } = render(
      <ConfirmDialog
        open={true}
        title={title}
        message={message}
        onConfirm={onConfirm}
        onOpenChange={onOpenChange}
      />
    );

    expect(getByText(title)).toBeTruthy();
    expect(getByText(message)).toBeTruthy();
    expect(getByText('Confirmar')).toBeTruthy();
    expect(getByText('Cancelar')).toBeTruthy();
  });

  it('chama onConfirm ao clicar no botão confirmar', () => {
    const { getByText } = render(
      <ConfirmDialog
        open={true}
        title={title}
        message={message}
        onConfirm={onConfirm}
        onOpenChange={onOpenChange}
      />
    );

    fireEvent.press(getByText('Confirmar'));
    expect(onConfirm).toHaveBeenCalled();
  });

  it('chama onOpenChange(false) ao clicar no botão cancelar', () => {
    const { getByText } = render(
      <ConfirmDialog
        open={true}
        title={title}
        message={message}
        onConfirm={onConfirm}
        onOpenChange={onOpenChange}
      />
    );

    fireEvent.press(getByText('Cancelar'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('usa labels customizados', () => {
    const { getByText } = render(
      <ConfirmDialog
        open={true}
        title={title}
        message={message}
        onConfirm={onConfirm}
        onOpenChange={onOpenChange}
        confirmLabel="OK"
        cancelLabel="Voltar"
      />
    );

    expect(getByText('OK')).toBeTruthy();
    expect(getByText('Voltar')).toBeTruthy();
  });
});
