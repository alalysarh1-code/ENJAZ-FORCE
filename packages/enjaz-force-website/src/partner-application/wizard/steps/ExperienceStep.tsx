'use client';

import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';

import { ChipMultiSelect, Field, TextareaField, TextField } from '@/ui';

import { PARTNER_ENJAZ_FORCE_EXPERIENCE_OPTIONS } from '../../data/partner-enjaz-force-experience-options';
import { PARTNER_APPLICATION_COPY } from '../../partner-application-copy';
import { type PartnerApplicationController } from '../../use-partner-application-state';

const FIELDS = PARTNER_APPLICATION_COPY.fields;

export function ExperienceStep({
  controller,
}: {
  controller: PartnerApplicationController;
}) {
  const { i18n } = useLingui();
  const { setField, state, toggleExperience } = controller;

  const experienceOptions = PARTNER_ENJAZ_FORCE_EXPERIENCE_OPTIONS.map((option) => ({
    label: i18n._(option.label),
    value: option.value,
  }));

  return (
    <>
      <Field
        hint={i18n._(FIELDS.enjazForceExperienceHint)}
        label={i18n._(FIELDS.enjazForceExperience)}
      >
        <ChipMultiSelect
          ariaLabel={i18n._(FIELDS.enjazForceExperience)}
          invalid={state.fieldErrors.enjazForceExperience !== undefined}
          onToggle={toggleExperience}
          options={experienceOptions}
          values={state.enjazForceExperience}
        />
      </Field>
      <Field
        hint={i18n._(FIELDS.enjazForceExperienceNotesHint)}
        label={i18n._(FIELDS.enjazForceExperienceNotes)}
      >
        <TextareaField
          ariaLabel={i18n._(FIELDS.enjazForceExperienceNotes)}
          invalid={state.fieldErrors.enjazForceExperienceNotes !== undefined}
          name="enjazForceExperienceNotes"
          onValueChange={(value) => setField('enjazForceExperienceNotes', value)}
          placeholder={i18n._(FIELDS.enjazForceExperienceNotesPlaceholder)}
          value={state.enjazForceExperienceNotes}
        />
      </Field>
      <Field
        hint={i18n._(FIELDS.enjazForceExperienceProofLinkHint)}
        label={i18n._(FIELDS.enjazForceExperienceProofLink)}
      >
        <TextField
          ariaLabel={i18n._(FIELDS.enjazForceExperienceProofLink)}
          inputMode="url"
          invalid={state.fieldErrors.enjazForceExperienceProofLink !== undefined}
          name="enjazForceExperienceProofLink"
          onValueChange={(value) =>
            setField('enjazForceExperienceProofLink', value)
          }
          placeholder={i18n._(msg`https://`)}
          value={state.enjazForceExperienceProofLink}
        />
      </Field>
    </>
  );
}
