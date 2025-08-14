# raise - lançando exceções (erros)

print(123)

# raise ValueError('Deu erro')
print(456)

# def divide(n, d):
#     try:
#         return n / d
#     except ZeroDivisionError:
#         print('___')
#         raise

# print(divide(8,0))

# def divide2(n, d):

#     if d == 0:
#         raise ZeroDivisionError('Voce está tentando dividir por 0')
    
#     return n / d

# print(divide2(8,0))
# print(divide2(8,'0'))

def nao_aceito_zero(d):
    if d == 0:
        raise ZeroDivisionError('Voce está tentando dividir por 0')
    return True

def deve_ser__int_ou_float(n):
    tipo_n = type(n)
    if not isinstance(n, (float, int)):
        raise TypeError(
            f'{n} deve ser int ou float.'
            f'"{tipo_n.__name__}" nviado.'
        )
    return True

def divide(n, d):
    deve_ser__int_ou_float(n)
    deve_ser__int_ou_float(d)
    nao_aceito_zero(d)
    return n / d

print(divide(8, '0'))