export enum TypeNotification {
  Demande = "demande",
  Confirmation = "confirmation",
  Rappel = "rappel",
  Annulation = "annulation",
  EtablissementValide = "etablissement_valide",
  EtablissementRejete = "etablissement_rejete",
}

export enum CanalNotification {
  Push = "push",
  Sms = "sms",
}

export enum StatutEnvoi {
  EnAttente = "en_attente",
  Envoye = "envoye",
  Echoue = "echoue",
}

/** Le canal SMS prend le relais quand le push échoue ou que le patient n'a pas de data (RG-09). */
export interface Notification {
  id: string;
  utilisateur_id: string;
  type: TypeNotification;
  canal: CanalNotification;
  statut_envoi: StatutEnvoi;
  tentative_count: number;
}
