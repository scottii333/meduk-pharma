import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CONTACT_FORM } from "@/content/contact";
import { CONTACT } from "@/content/site";
import { requestServiceEnquiry } from "@/lib/service-enquiry";

import { ContactForm } from "./contact-form";

afterEach(() => {
  vi.restoreAllMocks();
});

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(CONTACT_FORM.fields.name.label), "Sam Reid");
  await user.type(screen.getByLabelText(CONTACT_FORM.fields.company.label), "Northgate Pharmacy");
  await user.type(screen.getByLabelText(CONTACT_FORM.fields.email.label), "sam@northgate.example");
  await user.type(screen.getByLabelText(CONTACT_FORM.fields.message.label), "A wholesale quote.");
}

describe("ContactForm", () => {
  it("shows an error for every empty field and focuses the first", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: CONTACT_FORM.submit }));

    expect(screen.getByText(CONTACT_FORM.errors.name)).toBeInTheDocument();
    expect(screen.getByText(CONTACT_FORM.errors.message)).toBeInTheDocument();
    expect(screen.getByLabelText(CONTACT_FORM.fields.name.label)).toHaveFocus();
    expect(open).not.toHaveBeenCalled();
  });

  it("rejects an email address without a domain", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValidForm(user);
    const email = screen.getByLabelText(CONTACT_FORM.fields.email.label);
    await user.clear(email);
    await user.type(email, "sam@northgate");

    await user.click(screen.getByRole("button", { name: CONTACT_FORM.submit }));

    expect(screen.getByText(CONTACT_FORM.errors.email)).toBeInTheDocument();
    expect(email).toHaveAccessibleDescription(CONTACT_FORM.errors.email);
  });

  it("opens the email app with the request and says so", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<ContactForm />);
    await fillValidForm(user);

    await user.click(screen.getByRole("button", { name: CONTACT_FORM.submit }));

    expect(open).toHaveBeenCalledWith(expect.stringContaining(`mailto:${CONTACT.email}`), "_self");
    expect(screen.getByText(CONTACT_FORM.sending)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: CONTACT_FORM.submit })).toBeDisabled();
  });

  it("writes a picked service into the empty message box", () => {
    render(<ContactForm />);

    act(() => requestServiceEnquiry("Healthcare Solutions"));

    expect(screen.getByLabelText(CONTACT_FORM.fields.message.label)).toHaveValue(
      "Hello Meduk Pharma, I would like to know more about Healthcare Solutions.",
    );
  });

  it("keeps a message the visitor already wrote", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    const message = screen.getByLabelText(CONTACT_FORM.fields.message.label);
    await user.type(message, "My own words");

    act(() => requestServiceEnquiry("Healthcare Solutions"));

    expect(message).toHaveValue("My own words");
  });
});
