import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LeadForm from '@/components/LeadForm'

describe('LeadForm', () => {
  it('shows error when submitted empty', async () => {
    render(<LeadForm />)
    await userEvent.click(screen.getByRole('button', { name: /get free guide/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter your email address.'
    )
  })

  it('shows error when submitted with invalid email', async () => {
    render(<LeadForm />)
    await userEvent.type(screen.getByLabelText(/email address/i), 'notanemail')
    await userEvent.click(screen.getByRole('button', { name: /get free guide/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a valid email address.'
    )
  })

  it('shows success state after valid email submission', async () => {
    render(<LeadForm />)
    await userEvent.type(
      screen.getByLabelText(/email address/i),
      'test@example.com'
    )
    await userEvent.click(screen.getByRole('button', { name: /get free guide/i }))
    expect(screen.getByText(/you're in/i)).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /download guide/i })
    ).toHaveAttribute('href', '/guide.pdf')
  })
})
