import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import AboutCourse from '@/components/AboutCourse';
import enMessages from '../../messages/en.json';
import ruMessages from '../../messages/ru.json';

describe('AboutCourse component', () => {
  it('renders translated content in English', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <AboutCourse />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(enMessages.AboutCourse.title)).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.AboutCourse.forEveryoneTitle)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.AboutCourse.forEveryoneDescription)
    ).toBeInTheDocument();

    expect(
      screen.getByText(enMessages.AboutCourse.materialsTitle)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.AboutCourse.materialsDescription)
    ).toBeInTheDocument();

    expect(
      screen.getByText(enMessages.AboutCourse.freeEducationTitle)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.AboutCourse.freeEducationDescription)
    ).toBeInTheDocument();

    expect(
      screen.getByText(enMessages.AboutCourse.certificateTitle)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.AboutCourse.certificateDescription)
    ).toBeInTheDocument();
  });

  it('renders translated content in Russian', () => {
    render(
      <NextIntlClientProvider locale="ru" messages={ruMessages}>
        <AboutCourse />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(ruMessages.AboutCourse.title)).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.AboutCourse.forEveryoneTitle)
    ).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.AboutCourse.materialsTitle)
    ).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.AboutCourse.freeEducationTitle)
    ).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.AboutCourse.certificateTitle)
    ).toBeInTheDocument();
  });
});
