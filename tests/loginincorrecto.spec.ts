import { expect, test } from '@playwright/test'

test('Login inválido - Usuario incorrecto', async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/')
    
    // Ingresamos datos incorrectos a propósito
    await page.getByRole('textbox', {name: 'Username'}).fill('UsuarioFalso')
    await page.getByRole('textbox', {name: 'Password'}).fill('clave123')
    await page.getByRole('button', {name: 'Login'}).click()

    // Validamos que aparezca el cartel de alerta ("Invalid credentials")
    await expect(page.getByText('Invalid credentials')).toBeVisible()

})

