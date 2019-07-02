import React from 'react';
import { Field, reduxForm } from 'redux-form';
import { TextField, SelectField } from '../../../../fields';
import { MDBBtn, MDBFileInput } from 'mdbreact';

let Form = props => {
  const { handleSubmit, pristine, reset, submitting } = props;

  const filePath = '../../../img/';

  return (
    <form onSubmit={handleSubmit}>
      <Field
        name='humanId'
        component={TextField}
        type='text'
        label='Id игры (формируется автоматически)'
        group
        disabled
      />
      <Field
        name='description'
        component={TextField}
        type='text'
        label='Описание'
        group
      />
      <Field
        name='caption'
        component={TextField}
        type='text'
        label='Название игры или приза'
        group
      />
      <Field
        name='marketPrice'
        component={TextField}
        type='text'
        label='Рыночная цена приза'
        group
      />
      <Field
        name='duration'
        component={SelectField}
        label='Период'
        group
        options={[
          {
            text: '15 секунд',
            value: 15
          },
          {
            text: '30 секунд',
            value: 30
          },
          {
            text: '45 секунд',
            value: 45
          }
        ]}
        search={false}
      />
      <Field
        name='autoBetting'
        component={SelectField}
        label='Автоставки'
        group
        options={[
          {
            text: 'Да',
            value: 'on'
          },
          {
            text: 'Нет',
            value: 'off'
          }
        ]}
        search={false}
      />
      <p>Большая картинка</p>
      <MDBFileInput btnColor='unique' btn-size='sm' name='bigPic' />

      <p>Маленькая картинка</p>
      <MDBFileInput btnColor='unique' btn-size='sm' name='smallPic' />

      <MDBBtn type='submit' color='unique'>
        Создать
      </MDBBtn>
    </form>
  );
};

Form = reduxForm({
  form: 'createGame'
})(Form);

export default Form;
