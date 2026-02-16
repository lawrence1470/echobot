/**
 * Base domain error class
 * All business logic errors should extend this
 */
export class DomainError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number = 400
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * User not found error
 */
export class UserNotFoundError extends DomainError {
  constructor(phone: string) {
    super(
      `User not found: ${phone}`,
      "USER_NOT_FOUND",
      404
    );
  }
}

/**
 * Google account not connected error
 */
export class GoogleNotConnectedError extends DomainError {
  constructor(phone: string) {
    super(
      `Google account not connected for ${phone}`,
      "GOOGLE_NOT_CONNECTED",
      400
    );
  }
}

/**
 * Invalid phone number error
 */
export class InvalidPhoneError extends DomainError {
  constructor(phone: string) {
    super(
      `Invalid phone number: ${phone}`,
      "INVALID_PHONE",
      400
    );
  }
}

/**
 * Action execution error
 */
export class ActionExecutionError extends DomainError {
  constructor(actionType: string, reason: string) {
    super(
      `Failed to execute action ${actionType}: ${reason}`,
      "ACTION_EXECUTION_FAILED",
      500
    );
  }
}

/**
 * Calendar operation error
 */
export class CalendarError extends DomainError {
  constructor(operation: string, reason: string) {
    super(
      `Calendar operation failed (${operation}): ${reason}`,
      "CALENDAR_ERROR",
      500
    );
  }
}

/**
 * Gmail operation error
 */
export class GmailError extends DomainError {
  constructor(operation: string, reason: string) {
    super(
      `Gmail operation failed (${operation}): ${reason}`,
      "GMAIL_ERROR",
      500
    );
  }
}

/**
 * OAuth error
 */
export class OAuthError extends DomainError {
  constructor(provider: string, reason: string) {
    super(
      `OAuth failed for ${provider}: ${reason}`,
      "OAUTH_ERROR",
      400
    );
  }
}

/**
 * Validation error
 */
export class ValidationError extends DomainError {
  constructor(message: string) {
    super(message, "VALIDATION_ERROR", 400);
  }
}
