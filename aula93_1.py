# Try, except, else e finally 

# c = a/b 

try: 
    a = 18
    b = 0
    print('Linha 1')
    c = a / b
    print('Linha 2') # Aqui não aparece pq o erro acontece antes 
except:
    print('Dividiu por 0')

print('Continuar')

# Desse jeito é bom mas não muito bom pq não conseguimos informar qual erro que deu

try: 
    a = 18
    print('Linha 1')
    c = a / d
    print('Linha 2') 
except ZeroDivisionError:
    print('Dividiu por 0')
except NameError:
    print('Nome não definido')
except Exception: # A maior classe de erro, acima dela não tem nenhum outro erro
    print('Erro Desconhecodo')

try: 
    print('Linha 1'[1000])
except ZeroDivisionError:
    print('Dividiu por 0')
except (NameError, IndexError):
    print('Nome não definido + IndexError')
