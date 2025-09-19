import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import AboutProject from '@/components/AboutProject';
import enMessages from '../../messages/en.json';
import ruMessages from '../../messages/ru.json';

describe('AboutProject component', () => {
  it('renders translated content in English', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <AboutProject />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(enMessages.AboutProject.title)).toBeInTheDocument();
    expect(screen.getByText(enMessages.AboutProject.bio)).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.AboutProject.description)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.AboutProject.technologiesTitle)
    ).toBeInTheDocument();
  });

  it('renders translated content in Russian', () => {
    render(
      <NextIntlClientProvider locale="ru" messages={ruMessages}>
        <AboutProject />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(ruMessages.AboutProject.title)).toBeInTheDocument();
    expect(screen.getByText(ruMessages.AboutProject.bio)).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.AboutProject.description)
    ).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.AboutProject.technologiesTitle)
    ).toBeInTheDocument();
  });
});
