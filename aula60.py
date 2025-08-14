# Operacao ternaria (if e else em uma linha)
# <valor> if <condicao> else <outro valor>

# print('Valor' if True else 'Outro Valor')

# condicao = 10 == 10
# variavel = 'Valor' if condicao else 'Outro Valor'
# print(variavel)
# variavel = 'Valor' if 10 == 9 else 'Outro Valor'
# print(variavel)

# digito = 10
# novo_digito = 0 if digito > 9 else digito
# # novo_digito = digito if digito <= 9 else 0
# print(novo_digito)
#                cond1                      cond2
print('Valor' if True else 'Outro Valor' if True else 'Fim')
print('Valor' if True else 'Outro Valor' if False else 'Fim')
print('Valor' if False else 'Outro Valor' if True else 'Fim')
print('Valor' if False else 'Outro Valor' if False else 'Fim')