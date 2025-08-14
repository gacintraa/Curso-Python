'''
Valores padrao para parametros
Ao definir uma funcao, os parametros podem
ter valores padrao. Caso o valor nao seja
enviado para o parametro, o valor padrao sera 
usado.
Refatorar: editar o seu codigo.
'''
# Antes
# def soma(x, y, z):
#     print(x + y)

# soma(1, 2)
# soma(3, 5)
# soma(100, 200)
# Se eu adicionar o z na funcao isso gera um bug

# Assim fazemos da seguinte maneira
def soma(x, y , z=0): # Lembrando que 0 e considerado falsi
    if z is not None:
        print(f'{x=} {y=} {z=}', x + y + z)
    else: 
        print(f'{x=} {y=}', x + y)

soma(1, 2)
soma(3, 5)
soma(100, 200)
soma(1, 2, 4)
soma(y=1, z=2, x=4)

# def soma(x, z=None, y=None): # Assim como quando chamamos a funcao, quando estamos definindo se utilizamos um parametro nomeado os seguintes tb precisarao
#     if z is not None:
#         print(f'{x=} {y=} {z=}', x + y + z)
#     else: 
#         print(f'{x=} {y=}', x + y)
