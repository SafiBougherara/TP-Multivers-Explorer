import { useRef } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

// Schéma Zod
const schema = z.object({
  evaluateur: z.string().min(3, 'Minimum 3 caractères'),
  email: z.string().email('Email invalide'),
  note: z
    .number({ invalid_type_error: 'Note requise' })
    .int()
    .min(1, 'Min 1')
    .max(5, 'Max 5'),
  commentaire: z.string().max(200, 'Max 200 caractères').optional(),
});

const initialValues = { evaluateur: '', email: '', note: '', commentaire: '' };

export default function EvaluationForm({ characterName }) {
  const dialogRef = useRef(null);
  const submittedRef = useRef(null);

  function handleSubmit(values, { resetForm }) {
    submittedRef.current = { ...values };
    resetForm();
    dialogRef.current?.showModal();
  }

  return (
    <section className="evaluation">
      <h2>Laisser une note sur ce personnage</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={toFormikValidationSchema(schema)}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue }) => (
          <Form className="form" noValidate>
            {/* Nom */}
            <div className="field">
              <label htmlFor="evaluateur">Nom de l'évaluateur *</label>
              <Field id="evaluateur" name="evaluateur" type="text" />
              <ErrorMessage name="evaluateur" component="p" className="error" />
            </div>

            {/* Email */}
            <div className="field">
              <label htmlFor="email">Email *</label>
              <Field id="email" name="email" type="email" />
              <ErrorMessage name="email" component="p" className="error" />
            </div>

            {/* Note — converti en number */}
            <div className="field">
              <label htmlFor="note">Note (1–5) *</label>
              <Field name="note">
                {({ field }) => (
                  <input
                    {...field}
                    id="note"
                    type="number"
                    min="1"
                    max="5"
                    onChange={(e) =>
                      setFieldValue('note', e.target.value === '' ? '' : Number(e.target.value))
                    }
                  />
                )}
              </Field>
              <ErrorMessage name="note" component="p" className="error" />
            </div>

            {/* Commentaire */}
            <div className="field">
              <label htmlFor="commentaire">Commentaire (optionnel)</label>
              <Field id="commentaire" name="commentaire" as="textarea" rows={3} />
              <ErrorMessage name="commentaire" component="p" className="error" />
            </div>

            <button type="submit" className="btn-submit">Valider</button>
          </Form>
        )}
      </Formik>

      {/* Modale native — ouverte via useRef + .showModal() */}
      <dialog ref={dialogRef} className="modal">
        <h3>✅ Note envoyée !</h3>
        {submittedRef.current && (
          <ul>
            <li><strong>Personnage :</strong> {characterName}</li>
            <li><strong>Évaluateur :</strong> {submittedRef.current.evaluateur}</li>
            <li><strong>Email :</strong> {submittedRef.current.email}</li>
            <li><strong>Note :</strong> {submittedRef.current.note} / 5</li>
            {submittedRef.current.commentaire && (
              <li><strong>Commentaire :</strong> {submittedRef.current.commentaire}</li>
            )}
          </ul>
        )}
        <button className="btn-close" onClick={() => dialogRef.current?.close()}>Fermer</button>
      </dialog>
    </section>
  );
}
