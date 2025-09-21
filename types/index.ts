export enum ProspectStatus {
  PENDING = "PENDING",
  REACHED_OUT = "REACHED_OUT",
}

export enum ProspectVisa {
  O1 = "O-1",
  EB1A = "EB-1A",
  EB2_NIW = "EB-2 NIW",
  Unknown = "Unknown",
}

export enum Country {
  USA = "USA",
  Canada = "Canada",
  UK = "UK",
  Australia = "Australia",
  India = "India",
}

export type Prospect = {
  id: string;
  createdAt: string;
  firstName: string;
  lastName: string;
  email: string;
  linkedin: string;
  visas: ProspectVisa[];
  country: Country;
  message: string;
  resumeFileName?: string;
  resumeUrl?: string;
  status: ProspectStatus;
};

export enum AdminTab {
  PROSPECTS = "prospects",
  SETTINGS = "settings",
}
