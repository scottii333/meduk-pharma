import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CONTACT_FORM } from "@/content/contact";
import { CONTACT } from "@/content/site";
import { requestServiceEnquiry } from "@/lib/service-enquiry";

import { ContactForm } from "./contact-form";

const INTERESTS = ["Healthcare Solutions", CONTACT_FORM.otherInterest];

afterEach(() => {
  vi.restoreAllMocks();
});

const field = (label: string) => screen.getByLabelText(new RegExp(`^${label}`));

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(field(CONTACT_FORM.fields.name.label), "Sam Reid");
  await user.type(field(CONTACT_FORM.fields.email.label), "sam@northgate.example");
  await user.type(field(CONTACT_FORM.fields.message.label), "A wholesale quote, please.");
  act(() => requestServiceEnquiry("Healthcare Solutions"));
}

describe("ContactForm", () => {
  it("shows an error for every empty required field and focuses the first", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<ContactForm interests={INTERESTS} />);

    await user.click(screen.getByRole("button", { name: CONTACT_FORM.submit }));

    expect(screen.getByText(CONTACT_FORM.errors.name)).toBeInTheDocument();
    expect(screen.getByText(CONTACT_FORM.errors.email)).toBeInTheDocument();
    expect(screen.getByText(CONTACT_FORM.errors.interest)).toBeInTheDocument();
    expect(screen.getByText(CONTACT_FORM.errors.message)).toBeInTheDocument();
    expect(field(CONTACT_FORM.fields.name.label)).toHaveFocus();
    expect(open).not.toHaveBeenCalled();
  });

  it("rejects an email address without a domain", async () => {
    const user = userEvent.setup();
    render(<ContactForm interests={INTERESTS} />);
    await fillValidForm(user);
    const email = field(CONTACT_FORM.fields.email.label);
    await user.clear(email);
    await user.type(email, "sam@northgate");

    await user.click(screen.getByRole("button", { name: CONTACT_FORM.submit }));

    expect(email).toHaveAccessibleDescription(CONTACT_FORM.errors.email);
  });

  it("keeps only digits in the phone number and checks its length", async () => {
    const user = userEvent.setup();
    render(<ContactForm interests={INTERESTS} />);
    await fillValidForm(user);
    const phone = field(CONTACT_FORM.fields.phone.label);

    await user.type(phone, "12ab");
    expect(phone).toHaveValue("12");

    await user.click(screen.getByRole("button", { name: CONTACT_FORM.submit }));
    expect(phone).toHaveAccessibleDescription(CONTACT_FORM.errors.phone);
  });

  it("opens the email app with the request and says so", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<ContactForm interests={INTERESTS} />);
    await fillValidForm(user);

    await user.click(screen.getByRole("button", { name: CONTACT_FORM.submit }));

    const link = decodeURIComponent(String(open.mock.calls[0]?.[0]));
    expect(link).toContain(`mailto:${CONTACT.email}`);
    expect(link).toContain("Healthcare Solutions");
    expect(open.mock.calls[0]?.[1]).toBe("_self");
    expect(screen.getByText(CONTACT_FORM.sending)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: CONTACT_FORM.submit })).toBeDisabled();
  });

  it("chooses the interest when a service is picked in What we do", () => {
    render(<ContactForm interests={INTERESTS} />);
    expect(screen.getByText(CONTACT_FORM.choose)).toBeInTheDocument();

    act(() => requestServiceEnquiry("Healthcare Solutions"));

    expect(screen.queryByText(CONTACT_FORM.choose)).not.toBeInTheDocument();
    expect(screen.getAllByText("Healthcare Solutions").length).toBeGreaterThan(0);
  });

  it("ignores a service that is not on the list", () => {
    render(<ContactForm interests={INTERESTS} />);

    act(() => requestServiceEnquiry("Something unknown"));

    expect(screen.getByText(CONTACT_FORM.choose)).toBeInTheDocument();
  });
});
