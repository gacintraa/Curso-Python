# num = input('Digite um numero inteiro ')

# try:
#     int(num)
#     num_int = int(num)
#     if num_int % 2 == 0:
#         print(f'{num} é Par')
#     else:
#         print(f'{num} é Impar')
# except: 
#     print('Isso não e um numero inteiro')

######## Ex 2 

hora = input('Digite a hora ')

if hora.isdigit():
    hora_int = int(hora)
    hora_dia = hora_int >= 0 and hora_int <= 11
    hora_tarde = hora_int >= 12 and hora_int <= 17
    hora_noite = hora_int >= 18 and hora_int <= 23
    if hora_dia:
        print('Bom dia!')
    elif hora_tarde:
        print('Boa tarde!')
    elif hora_noite:
        print('Boa noite')
else:
     print('Isso não e um numero ')


######## Ex 3

# nome = input('Insira seu nome: ')
# nome_4 = len(nome) <= 4
# nome_6 = len(nome) <= 6

# if nome_4:
#     print('Seu nome e curto')
# elif nome_6:
#     print('Seu nome e normal')
# else:
#     print('Seu nome e muito grande')

