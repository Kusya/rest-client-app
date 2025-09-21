import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import AboutTeam from '@/components/AboutTeam';
import enMessages from '../../messages/en.json';
import ruMessages from '../../messages/ru.json';

describe('AboutTeam component', () => {
  it('renders translated content in English', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <AboutTeam />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(enMessages.AboutTeam.title)).toBeInTheDocument();

    const members = [
      enMessages.AboutTeam.kusya,
      enMessages.AboutTeam.mikalai,
      enMessages.AboutTeam.alexey,
    ];

    members.forEach((member) => {
      expect(screen.getByText(member.name)).toBeInTheDocument();
      expect(screen.getByText(member.bio)).toBeInTheDocument();
    });
  });

  it('renders translated content in Russian', () => {
    render(
      <NextIntlClientProvider locale="ru" messages={ruMessages}>
        <AboutTeam />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(ruMessages.AboutTeam.title)).toBeInTheDocument();

    const members = [
      ruMessages.AboutTeam.kusya,
      ruMessages.AboutTeam.mikalai,
      ruMessages.AboutTeam.alexey,
    ];

    members.forEach((member) => {
      expect(screen.getByText(member.name)).toBeInTheDocument();
      expect(screen.getByText(member.bio)).toBeInTheDocument();
    });
  });

  it('renders correct number of team member cards with correct links', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <AboutTeam />
      </NextIntlClientProvider>
    );

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(3);

    const members = [
      enMessages.AboutTeam.kusya,
      enMessages.AboutTeam.mikalai,
      enMessages.AboutTeam.alexey,
    ];

    members.forEach((member, index) => {
      expect(links[index]).toHaveAttribute('href', member.github);
    });
  });
});
