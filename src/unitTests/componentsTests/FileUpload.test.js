import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FileUpload from '../../components/FileUpload';

const labels = [
  'Personal Photo*',
  'Document Upload',
];

const data = {
  personal_photo: [{ name: 'photo.jpg' }],
  document_upload: [{ name: 'doc1.pdf' }, { name: 'doc2.pdf' }],
};

const errorText = {
  personal_photo: 'Photo is required',
  document_upload: '',
};

describe('FileUpload Component', () => {
  test('renders all labels', () => {
    render(
      <FileUpload
        labels={labels}
        onFileChange={jest.fn()}
        data={{}}
        errorText={{}}
        formType="testForm"
      />
    );
    labels.forEach(label => {
      expect(screen.getByText(label)).toBeTruthy();
    });
  });

  test('shows file names if provided in data', () => {
    render(
      <FileUpload
        labels={labels}
        onFileChange={jest.fn()}
        data={data}
        errorText={{}}
        formType="testForm"
      />
    );
    expect(screen.getByText('photo.jpg')).toBeTruthy();
    expect(screen.getByText('doc1.pdf, doc2.pdf')).toBeTruthy();
  });

  test('shows error message if errorText is provided', () => {
    render(
      <FileUpload
        labels={labels}
        onFileChange={jest.fn()}
        data={data}
        errorText={errorText}
        formType="testForm"
      />
    );
    expect(screen.getByText('Photo is required')).toBeTruthy();
  });

  test('shows default text when no file is chosen', () => {
    render(
      <FileUpload
        labels={labels}
        onFileChange={jest.fn()}
        data={{}}
        errorText={{}}
        formType="testForm"
      />
    );
    expect(screen.getAllByText('No file chosen...').length).toBe(labels.length);
  });
});
