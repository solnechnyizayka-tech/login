describe('Проверка авторизации', function () {                 // название набора тестов
    it('верный логин и верный пароль', function () {
    cy.visit('https://login.qa.studio/'); //Зашли на сайт
    cy.get('#mail').type('german@dolnikov.ru'); //Ввели верный логин
    cy.get('#pass').type('qa_one_love1'); //Вели верный пароль
    cy.get('#loginButton').click(); //Нажал войти
    cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверяю, что после авторизации вижу текст
    cy.get('#messageHeader').should('be.visible'); //текст виден пользователб
    cy.get('#exitMessageButton').should('be.visible'); //проверяю наличие кнопки крестик и что он виден пользователб
})

it('проверка восстановления пароля', function () {
    cy.visit('https://login.qa.studio/'); //Зашла на сайт
    cy.get('#forgotEmailButton').click(); //Нажала забыли пароль
    cy.get('#mailForgot').type('german@dolnikov.ru'); //ввела почту для восстановления
    cy.get('#restoreEmailButton').click(); //Нажала восстановить пароль
    cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //Проверяю, что после авторизации вижу текст
    cy.get('#messageHeader').should('be.visible'); //текст виден пользователб
    cy.get('#exitMessageButton').should('be.visible'); //проверяю наличие кнопки крестик и что он виден пользователб
})

it('верный логин и неверный пароль', function () {
    cy.visit('https://login.qa.studio/'); //Зашли на сайт
    cy.get('#mail').type('german@dolnikov.ru'); //Ввели верный логин
    cy.get('#pass').type('qa_one_love13'); //Вели неверный пароль
    cy.get('#loginButton').click(); //Нажал войти
    cy.get('#messageHeader').contains('Такого логина или пароля нет'); //Проверяю, что после авторизации вижу текст
    cy.get('#messageHeader').should('be.visible'); //текст виден пользователб
    cy.get('#exitMessageButton').should('be.visible'); //проверяю наличие кнопки крестик и что он виден пользователб
})

it('неверный логин и верный пароль', function () {
    cy.visit('https://login.qa.studio/'); //Зашли на сайт
    cy.get('#mail').type('german@dolnikova.ru'); //Ввели неверный логин
    cy.get('#pass').type('qa_one_love1'); //Вели верный пароль
    cy.get('#loginButton').click(); //Нажал войти
    cy.get('#messageHeader').contains('Такого логина или пароля нет'); //Проверяю, что после авторизации вижу текст
    cy.get('#messageHeader').should('be.visible'); //текст виден пользователб
    cy.get('#exitMessageButton').should('be.visible'); //проверяю наличие кнопки крестик и что он виден пользователб
})

it('проверка, что в логине @', function () {
    cy.visit('https://login.qa.studio/'); //Зашли на сайт
    cy.get('#mail').type('germandolnikov.ru'); //Ввели логин без @
    cy.get('#pass').type('qa_one_love1'); //Вели верный пароль
    cy.get('#loginButton').click(); //Нажал войти
    cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); //Проверяю, что после авторизации вижу текст
    cy.get('#messageHeader').should('be.visible'); //текст виден пользователб
    cy.get('#exitMessageButton').should('be.visible'); //проверяю наличие кнопки крестик и что он виден пользователб
})

it('проверка на приведение к строчным буквам в логине', function () {
    cy.visit('https://login.qa.studio/'); //Зашли на сайт
    cy.get('#mail').type('GerMan@Dolnikov.ru'); //Ввели верный логин с разным регистром
    cy.get('#pass').type('qa_one_love1'); //Вели верный пароль
    cy.get('#loginButton').click(); //Нажал войти
    cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверяю, что после авторизации вижу текст
    cy.get('#messageHeader').should('be.visible'); //текст виден пользователб
    cy.get('#exitMessageButton').should('be.visible'); //проверяю наличие кнопки крестик и что он виден пользователб
})
});

describe('Проверка покупки нового аватара', function () {                 // название набора тестов
    it('e2e тест на покупку нового аватара для тренера', function () {   // название теста
         cy.visit('https://pokemonbattle.ru/');                          // переходим на сайт https://pokemonbattle.ru/
         cy.get('input[id="k_email"]').type('USER_LOGIN');                   // вводим логин
         cy.get('input[id="k_password"]').type('USER_PASSWORD');               // вводим пароль
         cy.get('button[type="submit"]').click();                // нажимаем кнопку Подтвердить
         cy.wait(2000);
         cy.get('.header_card_trainer').click();            // Клик в шапке на аву тренера
         cy.wait(2000);
         cy.get('.k_mobile > :nth-child(5) > #dropdown > img').click(); // нажимаем кнопку Смена аватара
         cy.get('.available > button').first().click();   // кликаем Купить у первого доступного аватара
         cy.get('.card_number').type('4620869113632996');                     // вводим номер карты
         cy.get('.card_csv').type('125');                             // вводим CVV карты
         cy.get('.card_date').type('1226');                           // вводим срок действия карты
         cy.get('.card_name').type('NAME');                           // вводим имя владельца действия карты
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();     // нажимаем кнопку Оплатить
         cy.get('.threeds_number').type('56456');                            // вводим код подтверждения СМС
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();   // нажимаем кнопку Оплатить
         cy.contains('Покупка прошла успешно').should('be.visible');     // проверяем наличие и видимость сообщения об успешной покупке
     });
 })
