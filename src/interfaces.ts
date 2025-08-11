export interface TimezoneInfo {
  timezone: string;
  datetime: string;
  isDST: boolean;
  utcOffset: string;
  localizedFormat: string;
}

export interface TimeConversionResult {
  source: TimezoneInfo;
  target: TimezoneInfo;
  timeDifference: string;
}

export interface GetCurrentTimeParams {
  timezone: string;
  format?: 'iso' | 'local' | 'full';
}

export interface ConvertTimeParams {
  sourceTimezone: string;
  targetTimezone: string;
  time: string;
  date?: string;
}