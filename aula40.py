# Ex2 de while 

while True:
    numero_1 = input('Numero 1: ')
    numero_2 = input('Numero 2: ')
    operador = input('Operacao: (+ - * /) ')

    numeros_validos = None
    try:
        num_1_float = float(numero_1)
        num_2_float = float(numero_2)
        numeros_validos = True
    except:
        numeros_validos = None
    
    if numeros_validos is None:
        print('Um ou ambos os numeros sao invalidos')
        continue

    operadores_permitidos = '+-*/'

    if operador not in operadores_permitidos:
        print('Operador Invalido')
        continue

    if len(operador) > 1:
        print('Digite apenas um operador')
        continue
    
    if operador == '+':
        print(f'Resultado: {num_1_float+num_2_float}')
    elif operador == '-':
        print(f'Resultado: {num_1_float-num_2_float}')
        
    elif operador == '*':
        print(f'Resultado: {num_1_float*num_2_float}')

    elif operador == '/':
        print(f'Resultado: {num_1_float/num_2_float}')

    # sair = input('Quer Sair? [s]im: ')
    # sair = sair.lower()
    # sair = sair.startswith('s') # Retorna um valor bool
    sair = input('Quer Sair? [s]im: ').lower().startswith('s')
    
    if sair is True:
        break

